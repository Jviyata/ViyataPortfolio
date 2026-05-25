import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Mail, Eye, Calendar, MapPin, Clock, MessageSquare, TrendingUp } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useQuery } from '@tanstack/react-query';

interface ContactSubmission {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface VisitorStats {
  totalVisitors: number;
  uniqueVisitors: number;
  pageViews: number;
  avgSessionTime: string;
  topPages: { page: string; views: number }[];
  recentVisitors: { 
    id: string;
    timestamp: string;
    page: string;
    userAgent: string;
    location: string;
  }[];
}

export default function Admin() {
  const [timeRange, setTimeRange] = useState('7d');

  // Fetch contact submissions
  const { data: contacts, isLoading: contactsLoading } = useQuery({
    queryKey: ['/api/contacts'],
    queryFn: () => fetch('/api/contacts').then(res => res.json()) as Promise<ContactSubmission[]>
  });

  // Fetch visitor analytics
  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ['/api/analytics', timeRange],
    queryFn: () => fetch(`/api/analytics?range=${timeRange}`).then(res => res.json()) as Promise<VisitorStats>
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="pt-24 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Site <span className="text-primary">Analytics</span>
            </h1>
            <p className="text-xl text-foreground/70">
              Track visitor activity and contact submissions
            </p>
          </motion.div>

          {/* Time Range Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center mb-8"
          >
            <div className="bg-primary/5 p-1 border border-primary/10">
              {['24h', '7d', '30d', '3m'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 font-medium transition-all ${
                    timeRange === range
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-foreground/70 hover:text-foreground hover:bg-primary/10'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Analytics Dashboard */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Overview Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <Card className="border-primary/10 bg-primary/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
                <Users className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics?.totalVisitors || 0}</div>
                <p className="text-xs text-muted-foreground">
                  <TrendingUp className="inline w-3 h-3 mr-1" />
                  +12% from last period
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/10 bg-primary/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Page Views</CardTitle>
                <Eye className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics?.pageViews || 0}</div>
                <p className="text-xs text-muted-foreground">
                  +8% from last period
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/10 bg-primary/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Session</CardTitle>
                <Clock className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics?.avgSessionTime || '0m'}</div>
                <p className="text-xs text-muted-foreground">
                  +5% from last period
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/10 bg-primary/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Contact Forms</CardTitle>
                <Mail className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{contacts?.length || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Total submissions
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Recent Visitors */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Recent Visitors
                  </CardTitle>
                  <CardDescription>
                    Latest site activity and page visits
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsLoading ? (
                      <div className="text-center py-8 text-foreground/60">
                        Loading visitor data...
                      </div>
                    ) : analytics?.recentVisitors?.length ? (
                      analytics.recentVisitors.map((visitor, index) => (
                        <div key={visitor.id} className="flex items-start gap-3 p-3 border border-primary/10 bg-primary/5">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2 animate-pulse" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="font-medium truncate">{visitor.page}</p>
                              <span className="text-xs text-foreground/60">
                                {getTimeAgo(visitor.timestamp)}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <MapPin className="w-3 h-3 text-foreground/60" />
                              <span className="text-xs text-foreground/60">{visitor.location}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-foreground/60">
                        No recent visitors to display
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Submissions */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Contact Submissions
                  </CardTitle>
                  <CardDescription>
                    Messages received through contact forms
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {contactsLoading ? (
                      <div className="text-center py-8 text-foreground/60">
                        Loading contact submissions...
                      </div>
                    ) : contacts?.length ? (
                      contacts.slice(0, 5).map((contact) => (
                        <div key={contact.id} className="p-4 border border-primary/10 bg-primary/5">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-semibold">{contact.name}</h4>
                              <p className="text-sm text-foreground/60">{contact.email}</p>
                            </div>
                            <span className="text-xs text-foreground/60">
                              {getTimeAgo(contact.createdAt)}
                            </span>
                          </div>
                          <h5 className="font-medium text-sm mb-1">{contact.subject}</h5>
                          <p className="text-sm text-foreground/70 line-clamp-2">
                            {contact.message}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-foreground/60">
                        No contact submissions yet
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Top Pages */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Top Pages
                </CardTitle>
                <CardDescription>
                  Most visited pages on your portfolio
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {analytics?.topPages?.map((page, index) => (
                    <div key={page.page} className="flex items-center justify-between p-3 border border-primary/10 bg-primary/5">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="w-6 h-6 rounded-full p-0 flex items-center justify-center">
                          {index + 1}
                        </Badge>
                        <span className="font-medium">{page.page}</span>
                      </div>
                      <span className="text-sm text-foreground/60">{page.views} views</span>
                    </div>
                  )) || (
                    <div className="col-span-full text-center py-8 text-foreground/60">
                      No page data available
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}