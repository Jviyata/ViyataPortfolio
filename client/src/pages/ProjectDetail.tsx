import { useRoute } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, Clock, User, Wrench, ExternalLink, ChevronDown, Palette, Target, Lightbulb, BarChart3, Users, Layers, Database, Settings, Rocket, CheckCircle, ArrowRight, Sparkles, Code, LineChart, PieChart, Zap, Music, TrendingUp, Filter, Globe, FileText, Compass, Brain, Heart, Activity, Grid3X3, BookOpen, Type, ListOrdered } from "lucide-react";
import { Link } from "wouter";
import { projects } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";

export default function ProjectDetail() {
  const [, params] = useRoute("/project/:id");
  const project = projects.find(p => p.id === params?.id);
  const [activeSection, setActiveSection] = useState<string | null>('research');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  // Scroll to top when component mounts or project changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [params?.id]);

  // Audio control functions
  const handlePlayPresentation = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch((error) => {
          console.error('Error playing audio:', error);
        });
      }
    }
  };

  // Handle audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const handleEnded = () => setIsPlaying(false);
      const handlePause = () => setIsPlaying(false);
      
      audio.addEventListener('ended', handleEnded);
      audio.addEventListener('pause', handlePause);
      
      return () => {
        audio.removeEventListener('ended', handleEnded);
        audio.removeEventListener('pause', handlePause);
      };
    }
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project not found</h1>
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Audio element for presentation */}
      <audio 
        ref={audioRef}
        src="/attached_assets/final ad_1750294027437.mp3"
        preload="metadata"
      />
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Portfolio
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section with Parallax */}
      <section className={`pt-24 pb-16 relative overflow-hidden ${project.id === "skyalign-app" || project.id === "royel-otis-tour-poster" || project.id === "roomsync-app" || project.id === "sales-dashboard" || project.id === "product-redesign" || project.id === "data-dashboard" || project.id === "swiss-lockbox" ? "bg-white" : "bg-black"}`}>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 
              className={`text-4xl md:text-6xl font-bold mb-6 ${project.id === "skyalign-app" || project.id === "royel-otis-tour-poster" || project.id === "roomsync-app" || project.id === "sales-dashboard" || project.id === "product-redesign" || project.id === "data-dashboard" || project.id === "swiss-lockbox" ? "text-gray-900" : ""}`}
            >
              {project.title}
            </h1>
            <div className="w-16 h-1 bg-primary mx-auto mb-6" />
            
            <motion.p 
              className={`text-xl max-w-3xl mx-auto mb-8 ${project.id === "skyalign-app" || project.id === "royel-otis-tour-poster" || project.id === "roomsync-app" || project.id === "sales-dashboard" || project.id === "product-redesign" || project.id === "data-dashboard" || project.id === "swiss-lockbox" ? "text-gray-600" : "text-foreground/80"}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {project.description}
            </motion.p>
            
            {/* Tags */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="px-4 py-2 text-sm font-medium">
                  {tag}
                </Badge>
              ))}
            </div>




          </motion.div>

          {/* Interactive Main Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative overflow-hidden mb-16 group"
            style={{ y }}
          >
            <motion.img
              src={project.imageUrl}
              alt={project.imageAlt}
              className="w-full h-[60vh] object-cover transition-transform duration-700 group-hover:scale-105"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.6 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
            
            {/* Floating scroll indicator */}
            <motion.div
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="flex flex-col items-center gap-2 text-white/80">
                <span className="text-sm font-medium">Scroll to explore</span>
                <ChevronDown className="w-5 h-5" />
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>


      {/* Comprehensive Music Emotion Research Section */}
      {project.id === "data-dashboard" && (
        <>
          {/* Overview Section with Enhanced Design */}
          <section className="py-24 bg-white relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
              <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            </div>
            
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              {/* Main Overview */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-center mb-20"
              >
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
                  Data Visualization Research
                </span>
                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 leading-tight">
                  Project Overview
                </h2>
                <div className="w-32 h-1.5 bg-primary mx-auto rounded-full mb-10" />
                <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-6">
                  Music is often categorized by genre, but emotional response to music is far more nuanced. Streaming platforms, wellness apps, and recommendation systems increasingly rely on mood-based tagging—yet it is unclear whether genre alone is a reliable indicator of how listeners feel.
                </p>
                <p className="text-lg text-gray-500 max-w-4xl mx-auto leading-relaxed">
                  This project analyzes emotional responses to <span className="text-primary font-semibold">400 songs</span> across <span className="text-primary font-semibold">four genres</span>, examining how emotions correlate, evolve over time, vary by genre, and differ across listeners.
                </p>
              </motion.div>

              {/* Target Audience - Horizontal Cards */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-20"
              >
                <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">Who This Is For</h3>
                <div className="space-y-4">
                  {[
                    { Icon: Target, title: "Product Managers & Designers", desc: "Working on music streaming, recommendation systems, or wellness experiences" },
                    { Icon: BarChart3, title: "Data Analysts & Researchers", desc: "Interested in emotion modeling and data visualization" },
                    { Icon: Palette, title: "UX Teams", desc: "Designing mood-based personalization features" }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="group flex items-center gap-6 bg-white border border-gray-200 p-6 hover:border-primary/40 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="w-14 h-14 bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <item.Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg mb-1">{item.title}</h4>
                        <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Problem Statement - Split Layout */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-20"
              >
                <div className="grid lg:grid-cols-5 gap-8 items-center">
                  <div className="lg:col-span-2 flex flex-col items-center lg:items-start">
                    <div className="w-20 h-20 bg-primary/10 flex items-center justify-center mb-6">
                      <Lightbulb className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4 text-center lg:text-left">Problem Statement</h3>
                    <div className="w-16 h-1 bg-primary rounded-full" />
                  </div>
                  <div className="lg:col-span-3 bg-white border border-gray-200 p-8 shadow-lg">
                    <blockquote className="text-lg text-gray-700 leading-relaxed mb-6 italic border-l-4 border-primary pl-6">
                      "Music platforms often assign a single mood label to a song or playlist, assuming a consistent emotional response across listeners and contexts. However, emotional perception is subjective, dynamic, and influenced by genre, time, and individual differences."
                    </blockquote>
                    <div className="bg-primary/5 p-5 border border-primary/20">
                      <p className="text-primary font-medium leading-relaxed">
                        How do emotional responses to music vary across genres, over time, and across listeners—and what does that imply for mood-based product design?
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Key Research Questions - Numbered List */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">Key Research Questions</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { q: "Which emotions tend to co-occur, and which oppose each other?", Icon: Layers },
                    { q: "How does emotional response change as a song progresses?", Icon: TrendingUp },
                    { q: "Do genres have distinct emotional profiles?", Icon: Music },
                    { q: "Where do emotional responses overlap across genres?", Icon: Grid3X3 },
                    { q: "Do different listener groups perceive emotions differently?", Icon: Users }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.08 }}
                      className={`group flex items-center gap-4 bg-white border border-gray-200 hover:border-primary/40 p-5 transition-all duration-300 hover:shadow-md ${index === 4 ? 'md:col-span-2 md:max-w-md md:mx-auto' : ''}`}
                    >
                      <div className="flex items-center justify-center w-10 h-10 bg-primary text-white font-bold text-lg flex-shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex items-center gap-3 flex-1">
                        <item.Icon className="w-5 h-5 text-primary flex-shrink-0" />
                        <p className="text-gray-700 leading-relaxed">{item.q}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Dataset & Methodology - Enhanced */}
          <section className="py-24 bg-gray-50 relative">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Dataset & Methodology</h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </motion.div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {[
                  { value: "400", label: "Songs Analyzed", Icon: Music },
                  { value: "4", label: "Genres", Icon: Layers },
                  { value: "10", label: "Emotions Tracked", Icon: Heart },
                  { value: "6", label: "Visualizations", Icon: BarChart3 }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-white border border-gray-200 p-6 text-center hover:shadow-lg hover:border-primary/30 transition-all"
                  >
                    <stat.Icon className="w-6 h-6 text-primary mx-auto mb-3" />
                    <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Dataset Card */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="group relative"
                >
                  <div className="relative bg-white border border-gray-200 p-8 h-full shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-primary flex items-center justify-center">
                        <Database className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Dataset</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-3 border-b border-gray-100">
                        <span className="text-gray-500 flex items-center gap-2"><FileText className="w-4 h-4" /> Source</span>
                        <span className="text-gray-900 font-medium">Public music emotion dataset</span>
                      </div>
                      <div className="py-3 border-b border-gray-100">
                        <span className="text-gray-500 block mb-3">Genres Covered</span>
                        <div className="flex flex-wrap gap-2">
                          {["Classical", "Pop", "Rock", "Electronic"].map((g) => (
                            <span key={g} className="px-4 py-2 bg-primary/10 text-primary text-sm font-medium">{g}</span>
                          ))}
                        </div>
                      </div>
                      <div className="pt-2">
                        <span className="text-gray-500 block mb-3">Emotions Measured</span>
                        <div className="flex flex-wrap gap-2">
                          {["Happy", "Sad", "Amusing", "Annoying", "Anxious", "Relaxing", "Dreamy", "Energizing", "Joyful", "Neutral"].map((emotion) => (
                            <span key={emotion} className="px-3 py-1.5 bg-gray-50 text-gray-700 text-sm border border-gray-200">
                              {emotion}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Methodology Card */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="group relative"
                >
                  <div className="relative bg-white border border-gray-200 p-8 h-full shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-primary flex items-center justify-center">
                        <Settings className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Methodology</h3>
                    </div>
                    
                    <div className="space-y-3">
                      {[
                        { text: "Cleaned and normalized emotional annotation data", Icon: Filter },
                        { text: "Aggregated emotional scores by genre and time interval", Icon: BarChart3 },
                        { text: "Conducted correlation analysis with significance testing", Icon: Activity },
                        { text: "Designed dashboard for progressive insight discovery", Icon: Compass },
                        { text: "Built interactive visualizations using Plotly", Icon: LineChart },
                        { text: "Deployed application using Replit", Icon: Globe }
                      ].map((item, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="flex items-center gap-4 p-3 hover:bg-gray-50 transition-colors group/item"
                        >
                          <div className="w-8 h-8 bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover/item:bg-primary transition-colors">
                            <item.Icon className="w-4 h-4 text-primary group-hover/item:text-white transition-colors" />
                          </div>
                          <div className="flex items-center gap-3 flex-1">
                            <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold text-gray-500">{index + 1}</span>
                            <p className="text-gray-700 text-sm leading-relaxed">{item.text}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Live Dashboard - Enhanced */}
          <section className="py-24 bg-white relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
            </div>
            
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
                  Interactive Experience
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  Live Interactive Dashboard
                </h2>
                <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                  Explore the fully interactive Plotly dashboard. Click, hover, and filter to discover emotional patterns in music.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-primary/10 blur-2xl opacity-60" />
                <div className="relative bg-white border border-gray-200 p-6 md:p-8 shadow-2xl">
                  <div className="aspect-video overflow-hidden border border-gray-200 bg-gray-50">
                    <iframe
                      src="https://data-dashboard--viyatarutasart.replit.app"
                      title="Music Emotion Research Dashboard"
                      className="w-full h-full border-0"
                      allow="fullscreen"
                    />
                  </div>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <a 
                      href="https://data-dashboard--viyatarutasart.replit.app" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:scale-105"
                    >
                      <ExternalLink className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      Open Full Dashboard
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Visualization Design & Rationale - Enhanced */}
          <section className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-40 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
              <div className="absolute bottom-40 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            </div>
            
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
                  Design Decisions
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  Visualization Design & Rationale
                </h2>
                <p className="text-lg text-gray-500 max-w-3xl mx-auto">
                  Each visualization was carefully designed to answer specific research questions and support progressive insight discovery.
                </p>
              </motion.div>

              <div className="space-y-6">
                {[
                  {
                    num: "01",
                    title: "Emotion Correlation Matrix",
                    subtitle: "Interactive Heatmap",
                    purpose: "Understand how emotions relate to one another",
                    description: "An interactive correlation matrix allows users to hover to inspect exact correlation values, toggle statistical significance, and explore emotional clusters dynamically.",
                    why: "Plotly enables rich hover states and dynamic filtering, allowing viewers to explore emotional relationships without cluttering the interface.",
                    insight: "Emotional response is multi-dimensional, with both reinforcing and opposing emotional relationships—making single-mood labeling insufficient.",
                    Icon: Grid3X3
                  },
                  {
                    num: "02",
                    title: "Annotation Timing Behavior",
                    subtitle: "Time-Series Analysis",
                    purpose: "Analyze how emotions change over the duration of listening",
                    description: "A time-series visualization tracks how emotional annotations evolve across listening intervals.",
                    why: "Smooth transitions highlight emotional trends. Hover interactions support precise interpretation. Multiple emotion lines can be compared without overwhelming the viewer.",
                    insight: "High-arousal emotions peak early, while neutral responses increase over time—suggesting emotional normalization as listening continues.",
                    Icon: TrendingUp
                  },
                  {
                    num: "03",
                    title: "Emotional Profile by Genre",
                    subtitle: "Grouped Bar Chart",
                    purpose: "Compare emotional patterns across music genres",
                    description: "A grouped bar chart allows side-by-side comparison of emotional intensity across genres.",
                    why: "Clear visual comparison across categories. Effective for identifying dominant and secondary emotional signatures. Supports non-technical audiences.",
                    insight: "Each genre has a distinct emotional profile, but meaningful overlap exists—reinforcing that genre is an incomplete proxy for emotion.",
                    Icon: BarChart3
                  },
                  {
                    num: "04",
                    title: "Gender Differences in Perception",
                    subtitle: "Radar Chart",
                    purpose: "Explore how emotional perception varies across listener groups",
                    description: "A radar chart highlights relative emotional intensity patterns across genders.",
                    why: "Emphasizes shape and pattern differences. Encourages comparison without implying absolute judgment.",
                    insight: "Emotional perception varies subtly across listener groups, underscoring the importance of personalization in emotion-aware systems.",
                    Icon: Users
                  }
                ].map((viz, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="bg-white border border-gray-200 hover:border-primary/40 overflow-hidden transition-all duration-300 hover:shadow-xl">
                      <div className="flex flex-col lg:flex-row">
                        {/* Left side - Number and Icon */}
                        <div className="lg:w-48 bg-gradient-to-br from-primary/5 to-primary/10 p-8 flex lg:flex-col items-center justify-center gap-4">
                          <div className="w-16 h-16 bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                            <viz.Icon className="w-8 h-8 text-primary" />
                          </div>
                          <span className="text-4xl font-bold text-primary/30">{viz.num}</span>
                        </div>
                        
                        {/* Right side - Content */}
                        <div className="flex-1 p-8">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">{viz.subtitle}</span>
                          </div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-4">{viz.title}</h3>
                          
                          <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-gray-50 p-4 border border-gray-100">
                              <div className="flex items-center gap-2 mb-2">
                                <Target className="w-4 h-4 text-primary" />
                                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Purpose</span>
                              </div>
                              <p className="text-gray-900 font-medium text-sm">{viz.purpose}</p>
                            </div>
                            <div className="bg-primary/5 p-4 border border-primary/10">
                              <div className="flex items-center gap-2 mb-2">
                                <Zap className="w-4 h-4 text-primary" />
                                <span className="text-xs font-medium text-primary uppercase tracking-wider">Why This Approach</span>
                              </div>
                              <p className="text-gray-700 text-sm">{viz.why}</p>
                            </div>
                          </div>
                          
                          <p className="text-gray-600 leading-relaxed mb-4">{viz.description}</p>
                          
                          <div className="flex items-start gap-3 p-4 bg-gray-50 border border-gray-100">
                            <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <p className="text-gray-700 italic text-sm leading-relaxed">{viz.insight}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Key Takeaways & Product Implications - Enhanced */}
          <section className="py-24 bg-white relative">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Insights & Impact</h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </motion.div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Key Takeaways */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="group"
                >
                  <div className="bg-white border border-gray-200 p-8 h-full shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-primary flex items-center justify-center">
                        <Target className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Key Takeaways</h3>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Emotional response to music is complex and multi-dimensional",
                        "Emotional experience evolves over time",
                        "Genre provides context but not certainty",
                        "Listener perception introduces meaningful variability",
                        "Static mood labels oversimplify emotional experience"
                      ].map((takeaway, index) => (
                        <motion.li 
                          key={index} 
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors group/item"
                        >
                          <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover/item:bg-primary transition-colors">
                            <CheckCircle className="w-4 h-4 text-primary group-hover/item:text-white transition-colors" />
                          </div>
                          <span className="text-gray-700 leading-relaxed">{takeaway}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {/* Product Implications */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="group"
                >
                  <div className="bg-white border border-gray-200 p-8 h-full shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-primary flex items-center justify-center">
                        <Rocket className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Product Implications</h3>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Replace single mood tags with emotion profiles",
                        "Introduce time-aware emotional tagging",
                        "Design recommendation systems that adapt to listener perception",
                        "Treat emotion as a dynamic signal, not a fixed attribute"
                      ].map((implication, index) => (
                        <motion.li 
                          key={index} 
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors group/item"
                        >
                          <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover/item:bg-primary transition-colors">
                            <ArrowRight className="w-4 h-4 text-primary group-hover/item:text-white transition-colors" />
                          </div>
                          <span className="text-gray-700 leading-relaxed">{implication}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Technical & Future Improvements - Enhanced */}
          <section className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
            </div>
            
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              <div className="grid lg:grid-cols-2 gap-8 mb-12">
                {/* Design & Technical Decisions */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="bg-white border border-gray-200 p-8 hover:shadow-xl transition-all shadow-lg"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-primary flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Technical Decisions</h3>
                  </div>
                  <ul className="space-y-3">
                    {[
                      { text: "Used Plotly for interactive exploration and accessibility", Icon: BarChart3 },
                      { text: "Maintained consistent emotion color mapping across all views", Icon: Palette },
                      { text: "Structured the dashboard for progressive storytelling", Icon: BookOpen },
                      { text: "Deployed using Replit for live access and sharing", Icon: Globe }
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 transition-colors">
                        <div className="w-8 h-8 bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <item.Icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-gray-700 leading-relaxed">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Future Improvements */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="bg-white border border-gray-200 p-8 hover:shadow-xl transition-all shadow-lg"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-primary flex items-center justify-center">
                      <Compass className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">What I'd Improve Next</h3>
                  </div>
                  <ul className="space-y-3">
                    {[
                      { text: "Add personalization filters for individual listeners", Icon: User },
                      { text: "Correlate emotional response with audio features", Icon: Music },
                      { text: "Expand demographic dimensions beyond gender", Icon: TrendingUp },
                      { text: "Conduct usability testing on dashboard navigation", Icon: Activity }
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 transition-colors">
                        <div className="w-8 h-8 bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <item.Icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-gray-700 leading-relaxed">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Tools Used */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <div className="bg-white border border-gray-200 p-8 md:p-10 shadow-lg">
                  <div className="flex items-center justify-center gap-3 mb-8">
                    <Code className="w-6 h-6 text-primary" />
                    <h3 className="text-2xl font-bold text-gray-900">Tools & Technologies</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                    {[
                      { name: "Python", Icon: Code, category: "Analysis" },
                      { name: "Pandas", Icon: Database, category: "Analysis" },
                      { name: "NumPy", Icon: Grid3X3, category: "Analysis" },
                      { name: "Plotly", Icon: LineChart, category: "Visualization" },
                      { name: "Streamlit", Icon: Zap, category: "Framework" },
                      { name: "Replit", Icon: Globe, category: "Deployment" },
                      { name: "Figma", Icon: Palette, category: "Design" }
                    ].map((tool, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="group flex flex-col items-center gap-2 p-4 bg-gray-50 hover:bg-primary/5 border border-gray-200 hover:border-primary/30 transition-all cursor-default"
                      >
                        <div className="w-10 h-10 bg-white flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                          <tool.Icon className="w-5 h-5 text-primary" />
                        </div>
                        <span className="text-gray-900 font-medium text-sm">{tool.name}</span>
                        <span className="text-gray-400 text-xs">{tool.category}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Project Outcome */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 p-10 md:p-12 text-center">
                  <div className="w-16 h-16 bg-primary flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">Project Outcome</h3>
                  <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                    This project demonstrates <span className="text-primary font-semibold">end-to-end ownership</span>—from data analysis and visualization design to interactive deployment—transforming emotional data into <span className="text-primary font-semibold">actionable insights</span> that support product and design decision-making.
                  </p>
                </div>
              </motion.div>
            </div>
          </section>
        </>
      )}

      {/* Interactive Tableau Dashboard for Sales Dashboard */}
      {project.id === "sales-dashboard" && (
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            
            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: "$64M", label: "Total Revenue Analyzed", Icon: TrendingUp },
                  { value: "12", label: "Months of Data", Icon: Clock },
                  { value: "4", label: "Key Visualizations", Icon: BarChart3 },
                  { value: "33%", label: "Cancellation Rate Found", Icon: Target }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-white border border-gray-200 p-6 text-center hover:shadow-lg hover:border-primary/30 transition-all"
                  >
                    <stat.Icon className="w-6 h-6 text-primary mx-auto mb-3" />
                    <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Project Context */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                  Project Context
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Business Challenge</h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 border border-primary/20">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">The Challenge</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Transform 12 months of complex electronics sales transaction data from Kaggle into actionable business intelligence that reveals:
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Critical revenue trends and seasonal patterns",
                      "Product performance across categories",
                      "Customer purchasing behaviors",
                      "Operational improvement opportunities"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-3 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-gray-200 p-8 shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center">
                      <Lightbulb className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">My Approach</h3>
                  </div>
                  <div className="space-y-4">
                    {[
                      { step: "1", title: "Data Exploration", desc: "Analyzed dataset structure and identified key metrics" },
                      { step: "2", title: "Visualization Design", desc: "Chose chart types based on data relationships" },
                      { step: "3", title: "Interactive Dashboard", desc: "Built Tableau dashboard with filters and drill-downs" },
                      { step: "4", title: "Insight Extraction", desc: "Identified actionable business recommendations" }
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-primary font-bold text-sm">{item.step}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">{item.title}</span>
                          <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Live Dashboard */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                  Live Visualization
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Interactive Dashboard</h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </div>

              <div className="bg-white border border-gray-200 overflow-hidden shadow-xl">
                <div className="bg-primary px-6 py-4 flex items-center justify-between">
                  <h3 className="text-white font-bold text-lg">Electronic Sales Performance Dashboard</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                    <div className="w-3 h-3 bg-white/90 rounded-full"></div>
                  </div>
                </div>
                
                <div className="relative overflow-hidden group cursor-pointer flex items-center justify-center p-4 bg-gray-50">
                  <img 
                    src="/attached_assets/Slide2_1750293129768.jpeg"
                    alt="Interactive Tableau Dashboard Preview"
                    className="max-w-full max-h-[500px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 bg-transparent hover:bg-black/5 transition-colors flex items-center justify-center group"
                  >
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-white px-6 py-3 rounded-full font-medium shadow-lg flex items-center gap-2">
                      <span>Open Live Dashboard</span>
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Key Visualizations */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                  Dashboard Components
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Four Strategic Views</h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { 
                    title: "Total Sales Distribution", 
                    desc: "Pie chart revealing revenue breakdown across product categories",
                    insight: "Smartphones dominate at 34% of $64M total revenue",
                    Icon: PieChart
                  },
                  { 
                    title: "Purchase Quantity Over Time", 
                    desc: "Time-series tracking seasonal purchasing patterns",
                    insight: "January shows significant sales surge indicating post-holiday trends",
                    Icon: TrendingUp
                  },
                  { 
                    title: "Shipping Preferences", 
                    desc: "Analysis of customer delivery method choices by product value",
                    insight: "Higher-value items correlate with premium shipping selection",
                    Icon: Globe
                  },
                  { 
                    title: "Order Status Analysis", 
                    desc: "Breakdown of order completion, cancellation, and pending rates",
                    insight: "33% cancellation rate = major revenue recovery opportunity",
                    Icon: Activity
                  }
                ].map((viz, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white border border-gray-200 p-6 hover:shadow-xl hover:border-primary/30 transition-all group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                        <viz.Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 mb-2">{viz.title}</h4>
                        <p className="text-sm text-gray-600 mb-3">{viz.desc}</p>
                        <div className="flex items-start gap-2 p-3 bg-primary/5 border border-primary/10">
                          <Lightbulb className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-700 font-medium">{viz.insight}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Key Findings & Recommendations */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                  Business Impact
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Key Findings & Recommendations</h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div className="bg-white border border-gray-200 p-8 shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Key Findings</h3>
                  </div>
                  <ul className="space-y-4">
                    {[
                      "Smartphones generate 34% of total $64M revenue",
                      "33% order cancellation rate represents significant lost revenue",
                      "January shows highest purchase volume (seasonal trend)",
                      "Premium shipping preferred for high-value electronics",
                      "Regional variations in product category preferences"
                    ].map((finding, index) => (
                      <li key={index} className="flex items-center gap-3 text-sm group">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                          <CheckCircle className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                        </div>
                        <span className="text-gray-700">{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center">
                      <Rocket className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Strategic Recommendations</h3>
                  </div>
                  <ul className="space-y-4">
                    {[
                      { bold: "Reduce Cancellations", desc: "Implement cart abandonment recovery to capture 33% lost orders" },
                      { bold: "Seasonal Inventory", desc: "Increase stock levels before January peak demand" },
                      { bold: "Smartphone Focus", desc: "Prioritize marketing for highest-revenue category" },
                      { bold: "Shipping Strategy", desc: "Offer premium shipping discounts on high-value items" }
                    ].map((rec, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm">
                        <ArrowRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span><strong className="text-gray-900">{rec.bold}:</strong> <span className="text-gray-700">{rec.desc}</span></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Tools & Skills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-gray-50 border border-gray-200 p-8">
                <div className="flex items-center justify-center gap-3 mb-8">
                  <Code className="w-6 h-6 text-primary" />
                  <h3 className="text-2xl font-bold text-gray-900">Tools & Skills Applied</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { name: "Tableau", category: "Visualization", Icon: BarChart3 },
                    { name: "Data Analysis", category: "Analytics", Icon: TrendingUp },
                    { name: "Kaggle Dataset", category: "Data Source", Icon: Database },
                    { name: "Business Intelligence", category: "Strategy", Icon: Lightbulb }
                  ].map((tool, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex flex-col items-center gap-2 p-4 bg-white border border-gray-200 hover:border-primary/30 hover:shadow-md transition-all"
                    >
                      <div className="w-10 h-10 bg-primary/10 flex items-center justify-center">
                        <tool.Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-gray-900 font-medium text-sm">{tool.name}</span>
                      <span className="text-gray-400 text-xs">{tool.category}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}



      {/* Live App Demo for SkyAlign */}
      {project.id === "skyalign-app" && (
        <>
          {/* Overview */}
          <section className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-16"
              >
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
                  Skylo Technologies · Summer 2023
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Overview</h2>
                <div className="w-16 h-1 bg-primary rounded-full mb-8" />
                <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">
                  At Skylo Technologies, I embedded with the product team as a UX Design Intern, working on initiatives that required translating highly technical satellite infrastructure into clear, purposeful user experiences. My work spanned research synthesis, use case development, and product design — giving me hands-on exposure to the full arc of a design process within a fast-moving startup environment.
                </p>
              </motion.div>

              {/* Problem Space */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="grid lg:grid-cols-5 gap-8 items-start mb-20"
              >
                <div className="lg:col-span-2">
                  <div className="w-14 h-14 bg-primary/10 flex items-center justify-center mb-5">
                    <Brain className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Problem Space</h3>
                  <div className="w-12 h-1 bg-primary rounded-full" />
                </div>
                <div className="lg:col-span-3 bg-gray-50 p-8 border border-gray-200">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Skylo's multicast satellite technology offers reliable connectivity in environments where traditional networks fail. The design challenge was not the technology itself — it was communicating its value clearly to diverse stakeholders, and making it accessible to users operating in demanding, low-connectivity conditions.
                  </p>
                  <p className="text-primary font-medium">My role was to bridge that gap.</p>
                </div>
              </motion.div>

              {/* Projects */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-6"
              >
                <h3 className="text-3xl font-bold text-gray-900 mb-10">Projects</h3>
              </motion.div>

              {/* Project 01 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-12 border border-gray-200 p-8 hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-5xl font-bold text-primary/20 font-serif">01</span>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Use Case Studies</h4>
                    <p className="text-gray-500 text-sm">Grounding satellite technology in real operational contexts</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-gray-700 leading-relaxed mb-3">
                    <strong>The challenge:</strong> Skylo needed a way to demonstrate how its multicast satellite products could integrate into the operational workflows of real organizations — not as a future concept, but as a concrete, actionable solution.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    <strong>My approach:</strong> I identified three organizations with distinct connectivity needs and conducted research into each organization's existing systems, user pain points, and operational constraints before designing around them — grounding the use cases in real user needs rather than hypothetical scenarios.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  {[
                    {
                      org: "Purdue University",
                      context: "Severe weather communication",
                      insight: "Campus alerts are time-critical and fragmented across platforms, creating gaps in reach when cellular infrastructure is overwhelmed.",
                      Icon: Globe
                    },
                    {
                      org: "Woods Hole Oceanographic Institution",
                      context: "Open ocean research vessels",
                      insight: "Limited, intermittent connectivity at sea creates gaps in safety communication and real-time data transmission between vessels and onshore teams.",
                      Icon: Compass
                    },
                    {
                      org: "Goonj",
                      context: "Humanitarian logistics, India",
                      insight: "Field teams in rural and underserved regions face significant communication barriers that hinder coordination and resource distribution.",
                      Icon: Users
                    }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="bg-gray-50 p-5 border border-gray-100"
                    >
                      <div className="w-10 h-10 bg-primary/10 flex items-center justify-center mb-3">
                        <item.Icon className="w-5 h-5 text-primary" />
                      </div>
                      <h5 className="font-bold text-gray-900 text-sm mb-1">{item.org}</h5>
                      <p className="text-xs text-primary font-medium mb-2">{item.context}</p>
                      <p className="text-xs text-gray-600 leading-relaxed">{item.insight}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="bg-primary/5 border border-primary/20 p-5">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    <strong className="text-primary">Deliverable:</strong> Each use case was structured as a product-ready document — including a user profile, current system analysis, wants and needs, key frustrations, and a clear articulation of how Skylo's product resolves them. These were designed to function as both internal alignment tools and external-facing sales enablement materials.
                  </p>
                </div>
              </motion.div>

              {/* Figma Embed — User Persona */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <p className="text-xs font-sans tracking-[0.2em] uppercase text-[#6B6A66] mb-4">User Persona</p>
                <div className="w-full border border-gray-200 bg-gray-50" style={{ height: 600 }}>
                  <iframe
                    src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Ffile%2FepBPiRuKOwVUC5HumBhxT7%2FUser-Persona-Template-(Community)%3Ftype%3Ddesign%26node-id%3D0%3A1%26mode%3Ddesign%26t%3DOnvsVu4ua90thJf2-1"
                    className="w-full h-full border-0"
                    title="User Persona — Skylo Use Case"
                    allowFullScreen
                  />
                </div>
              </motion.div>

              {/* Project 02 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-16 border border-gray-200 p-8 hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-5xl font-bold text-primary/20 font-serif">02</span>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">SkyAlign: Satellite Angle Locator</h4>
                    <p className="text-gray-500 text-sm">End-to-end UI design for a precision field tool</p>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      <strong>The challenge:</strong> Aligning a satellite antenna in the field is a technically precise task. Field technicians need accurate azimuth and elevation data relative to their exact GPS coordinates — quickly, and in environments where connectivity and time are limited.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      <strong>My approach:</strong> I led the end-to-end UI design for SkyAlign, a mobile application that calculates and displays satellite angle and direction based on the user's location. The design prioritized clarity and speed-of-use for a technical user in an outdoor, high-stakes context — minimal cognitive load, large actionable data, and a visual language borrowed from navigation and aerospace interfaces.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-5 border border-gray-100">
                      <p className="text-sm font-semibold text-gray-900 mb-1">Project Status at Internship End</p>
                      <p className="text-sm text-gray-600 leading-relaxed">UI completed. Full integration with the Android Studio codebase was in progress — the project concluded before engineering implementation was finalized.</p>
                    </div>
                    <div className="bg-primary/5 p-5 border border-primary/20">
                      <p className="text-sm font-semibold text-primary mb-1">Full Circle</p>
                      <p className="text-sm text-gray-700 leading-relaxed">After switching to Data Visualization, I returned to SkyAlign and built a working version myself. The live demo below is that implementation — a fully coded, functional version of the original design, realized through skills developed after leaving Skylo.</p>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </section>

          {/* Live Demo */}
          <section className="py-24 bg-gray-50 border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-16"
              >
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
                  Interactive Demo
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Live App Experience</h2>
                <div className="w-16 h-1 bg-primary rounded-full mb-6" />
                <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                  A fully coded, functional version of the original internship design — built after switching to Data Visualization and developing the technical skills to bring it to life.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex justify-center items-start gap-16 relative"
              >
                {/* Side note */}
                <div className="hidden lg:block w-64 pt-16 flex-shrink-0">
                  <div className="border border-primary/20 bg-white p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                      <p className="text-primary font-medium text-sm">Try it live</p>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Click "Let's Explore" and interact with the real SkyAlign interface.
                    </p>
                  </div>
                </div>

                {/* iPhone Mockup */}
                <div className="relative mx-auto flex-shrink-0">
                  {/* Depth layers behind phone */}
                  <div className="absolute inset-0 translate-x-6 translate-y-6 bg-primary/10" />
                  <div className="absolute inset-0 translate-x-3 translate-y-3 bg-primary/20" />
                  <div className="relative">
                    <div className="w-[375px] h-[812px] bg-gray-900 p-1 shadow-2xl border-2 border-gray-700">
                      <div className="w-full h-full bg-black overflow-hidden relative">
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black z-20"></div>
                        <div className="w-full h-full overflow-auto bg-white">
                          <iframe
                            src="https://sky-location-tracker-viyatarutasart.replit.app/"
                            className="w-full h-full border-0 overflow-auto"
                            title="SkyAlign Satellite Positioning App"
                            loading="eager"
                            allow="geolocation *; camera *; microphone *; fullscreen *"
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation allow-top-navigation-by-user-activation allow-modals"
                            style={{ minHeight: '100%', minWidth: '100%', overflowX: 'auto', overflowY: 'auto' }}
                            scrolling="yes"
                          />
                        </div>
                        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/40 rounded-full"></div>
                      </div>
                    </div>
                    <div className="absolute -left-1 top-20 w-1 h-10 bg-gray-700 rounded-r"></div>
                    <div className="absolute -left-1 top-32 w-1 h-6 bg-gray-700 rounded-r"></div>
                    <div className="absolute -left-1 top-40 w-1 h-6 bg-gray-700 rounded-r"></div>
                    <div className="absolute -right-1 top-24 w-1 h-12 bg-gray-700 rounded-l"></div>
                  </div>
                </div>

                {/* Spacer for symmetry */}
                <div className="hidden lg:block w-64 flex-shrink-0" />
              </motion.div>
            </div>
          </section>

          {/* Process & Skills + Reflection */}
          <section className="py-24 bg-white border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Process & Reflection</h2>
                <div className="w-16 h-1 bg-primary rounded-full" />
              </motion.div>

              <div className="grid lg:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="bg-gray-50 border border-gray-200 p-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center">
                      <Settings className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Process & Skills</h3>
                  </div>
                  <ul className="space-y-4">
                    {[
                      "Agile product environment with cross-functional engineering and product stakeholders",
                      "User story analysis to identify and prioritize design problems",
                      "Iterative wireframing and UI development in Figma",
                      "Structuring design work to serve both user needs and business goals"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                        <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="bg-gray-50 border border-gray-200 p-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center">
                      <Rocket className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Reflection</h3>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">
                    This internship sharpened my ability to design under real constraints — technical complexity, diverse user contexts, and the pressure of a startup timeline. Working on satellite technology pushed me to ask better research questions and make design decisions grounded in operational reality, not assumptions.
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    I left with a stronger foundation in product thinking, a clearer design process, and direct experience contributing to work with genuine business and human impact.
                  </p>
                </motion.div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Design Process for Royel Otis */}
      {project.id === "royel-otis-tour-poster" && (
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            
            {/* Inspiration Board - Side by Side Layout */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                  Research Phase
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Inspiration Board</h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </div>

              <div className="grid lg:grid-cols-2 gap-8 items-center">
                {/* Images Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { src: "/attached_assets/blondie-poster.jpeg", label: "Blondie 1977 Tour" },
                    { src: "/attached_assets/nina-miles-poster.jpeg", label: "Nina & Miles Print" },
                    { src: "/attached_assets/vintage-poster.jpeg", label: "Vintage Concert Art" },
                    { src: "/attached_assets/composition-poster.jpeg", label: "Composition Study" }
                  ].map((img, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="group relative overflow-hidden"
                    >
                      <img 
                        src={img.src} 
                        alt={img.label}
                        className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <span className="text-white text-sm font-medium">{img.label}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Influences List */}
                <div className="bg-gray-50 p-8 border border-gray-200">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center">
                      <Palette className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Visual Identity Influences</h3>
                  </div>
                  <ul className="space-y-4">
                    {[
                      { title: "Bold Typography", desc: "Blondie's 1977 LA tour poster - high contrast impact" },
                      { title: "Sophisticated Palettes", desc: "Nina Simone & Miles Davis concert print aesthetics" },
                      { title: "Punk & New Wave", desc: "Vintage alternative poster visual language" },
                      { title: "Expressive Lettering", desc: "Hand-drawn typography and layering techniques" },
                      { title: "High Contrast", desc: "Black and white compositions with texture" }
                    ].map((item, index) => (
                      <motion.li 
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.08 }}
                        className="flex items-start gap-3 group/item"
                      >
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover/item:bg-primary transition-colors">
                          <CheckCircle className="w-4 h-4 text-primary group-hover/item:text-white transition-colors" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">{item.title}</span>
                          <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Sketches Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                  Ideation Phase
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Initial Sketches</h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                  Early explorations of layout, typography placement, and visual hierarchy before moving to digital execution.
                </p>
              </div>

              <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 border border-primary/20">
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { 
                      title: "Layout Exploration", 
                      desc: "Tested various compositions for band imagery and text placement",
                      Icon: Layers
                    },
                    { 
                      title: "Typography Studies", 
                      desc: "Experimented with distressed and expressive lettering styles",
                      Icon: Type
                    },
                    { 
                      title: "Visual Hierarchy", 
                      desc: "Refined information flow from band name to venue details",
                      Icon: ListOrdered
                    }
                  ].map((sketch, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.15 }}
                      className="bg-white p-6 border border-gray-200 hover:shadow-lg hover:border-primary/30 transition-all group"
                    >
                      <div className="w-12 h-12 bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                        <sketch.Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">{sketch.title}</h4>
                      <p className="text-sm text-gray-600">{sketch.desc}</p>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-8 p-6 bg-white/80 backdrop-blur-sm border border-primary/10">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Key Insight from Sketching</h4>
                      <p className="text-gray-700">The initial sketches revealed that integrating the band name with the portrait created a more dynamic and memorable composition than traditional stacked layouts.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Design Iterations - Horizontal Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                  Refinement Phase
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Design Iterations</h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </div>

              <div className="bg-white border border-gray-200 overflow-hidden shadow-lg">
                <img 
                  src="/attached_assets/Untitled-1.png" 
                  alt="Royel Otis poster design iterations"
                  className="w-full"
                />
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Layout Refinement Process</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { num: "01", title: "Artist Name", desc: "Woven typography organically around band member silhouettes" },
                      { num: "02", title: "Tour Info", desc: "Proper breathing room and cleaner hierarchy for venue details" },
                      { num: "03", title: "Portrait Framing", desc: "Systematic approach while maintaining individual personality" },
                      { num: "04", title: "Space Utilization", desc: "Redistributed visual weight for balanced compositions" }
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="text-center p-4 bg-gray-50 border border-gray-100"
                      >
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-white font-bold text-sm">{item.num}</span>
                        </div>
                        <h4 className="font-bold text-gray-900 text-sm mb-2">{item.title}</h4>
                        <p className="text-xs text-gray-600">{item.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Final Design - Hero Display */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                  Final Deliverable
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Final Design</h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </div>

              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-primary/20 blur-2xl opacity-50 group-hover:opacity-80 transition-opacity" />
                  <img 
                    src="/attached_assets/cover.jpg" 
                    alt="Final Royel Otis North American Tour poster design"
                    className="relative w-full shadow-2xl"
                  />
                </motion.div>

                <div className="space-y-6">
                  <div className="bg-white border border-gray-200 p-6 shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Design Achievements</h3>
                    </div>
                    <div className="space-y-4">
                      {[
                        { title: "Energy & Visibility", desc: "Captures Royel Otis's energy with vibrant color and distressed typography" },
                        { title: "Format Optimization", desc: "Optimized for both digital and physical promotional formats" },
                        { title: "Brand Alignment", desc: "Achieves strong brand alignment with high visual engagement" }
                      ].map((item, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-gray-50">
                          <ArrowRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="font-medium text-gray-900">{item.title}</span>
                            <p className="text-sm text-gray-600">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-primary/5 border border-primary/20 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Code className="w-5 h-5 text-primary" />
                      <h4 className="font-bold text-gray-900">Design Solution Components</h4>
                    </div>
                    <ul className="space-y-3">
                      {[
                        { bold: "Strategic Color", desc: "High-impact palette enhances brand energy" },
                        { bold: "Sophisticated Typography", desc: "Hierarchical system mirrors musical rhythm" },
                        { bold: "Integrated Visual Language", desc: "Cohesive system communicates brand effectively" }
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-3 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span><strong className="text-gray-900">{item.bold}:</strong> <span className="text-gray-600">{item.desc}</span></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Academic Context - Clean Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-gray-50 border border-gray-200 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-primary flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Academic Context</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 w-24 text-sm">Course</span>
                      <span className="text-gray-900 font-medium">AD206, Purdue University</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 w-24 text-sm">Advisor</span>
                      <span className="text-gray-900 font-medium">Professor Do Gyun Kim</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 w-24 text-sm">Timeline</span>
                      <span className="text-gray-900 font-medium">Spring 2024</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 w-24 text-sm">Domain</span>
                      <span className="text-gray-900 font-medium">Visual Communication, Typography</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 w-24 text-sm">Type</span>
                      <span className="text-gray-900 font-medium">Individual Academic Project</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 w-24 text-sm">Focus</span>
                      <span className="text-gray-900 font-medium">Advanced Design Proficiency</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

        {/* RoomSync-specific content */}
        {project?.id === "roomsync-app" && (
          <section className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              
              {/* Stats Row */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-20"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { value: "15", label: "Students Interviewed", Icon: Users },
                    { value: "6", label: "Weeks Development", Icon: Clock },
                    { value: "4.7/5", label: "Peer Rating", Icon: Sparkles },
                    { value: "3", label: "Core Features", Icon: Layers }
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="bg-white border border-gray-200 p-6 text-center hover:shadow-lg hover:border-primary/30 transition-all"
                    >
                      <stat.Icon className="w-6 h-6 text-primary mx-auto mb-3" />
                      <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                      <div className="text-sm text-gray-500">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* User Research - Side by Side */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-20"
              >
                <div className="text-center mb-12">
                  <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                    Discovery Phase
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">User Research & Insights</h2>
                  <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  {/* Pain Points with Big Numbers */}
                  <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 border border-primary/20">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center">
                        <Target className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Key Pain Points Discovered</h3>
                    </div>
                    <div className="space-y-6">
                      {[
                        { stat: "78%", desc: "Faced frequent overlap in bathroom/kitchen use" },
                        { stat: "65%", desc: "Experienced tension due to unclear cleaning duties" },
                        { stat: "83%", desc: "Wanted non-intrusive method to track guest visits" }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <div className="text-4xl font-bold text-primary">{item.stat}</div>
                          <p className="text-gray-700 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Design Principles */}
                  <div className="space-y-4">
                    {[
                      { title: "Reduce Friction", desc: "Avoid features that require awkward confrontation or extensive back-and-forth", Icon: Zap },
                      { title: "Quick Interactions", desc: "Users should complete tasks like scheduling or messaging in under 30 seconds", Icon: Clock },
                      { title: "Visual Clarity", desc: "Use intuitive visual indicators for at-a-glance insights", Icon: Target }
                    ].map((principle, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-white border border-gray-200 p-6 hover:shadow-lg hover:border-primary/30 transition-all group"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                            <principle.Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 mb-2">{principle.title}</h4>
                            <p className="text-sm text-gray-600">{principle.desc}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Design Process - Screen Showcase */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-20"
              >
                <div className="text-center mb-12">
                  <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                    Design Phase
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Interface Design</h2>
                  <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { src: "/attached_assets/dashboard.png", title: "Dashboard", desc: "Central hub with color-coded priorities" },
                    { src: "/attached_assets/reminders.png", title: "Reminders", desc: "Task management with scheduling" },
                    { src: "/attached_assets/vistor.png", title: "Visitor Log", desc: "Non-intrusive guest tracking" }
                  ].map((screen, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.15 }}
                      className="group"
                    >
                      <div className="bg-white border border-gray-200 overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all">
                        <div className="relative overflow-hidden">
                          <img 
                            src={screen.src} 
                            alt={screen.title}
                            className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-6">
                          <h4 className="font-bold text-gray-900 mb-2">{screen.title}</h4>
                          <p className="text-sm text-gray-600">{screen.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Technical Implementation - Side by Side Cards */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-20"
              >
                <div className="text-center mb-12">
                  <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                    Development Phase
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Technical Implementation</h2>
                  <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="bg-white border border-gray-200 p-8 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center">
                        <Code className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Tech Stack</h3>
                    </div>
                    <div className="space-y-4">
                      {[
                        { label: "Frontend", value: "React with hooks and context API" },
                        { label: "Styling", value: "Tailwind CSS utility-first" },
                        { label: "Routing", value: "React Router v6" },
                        { label: "Date Logic", value: "Day.js formatting" },
                        { label: "Persistence", value: "LocalStorage abstraction" }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                          <span className="text-gray-500 text-sm">{item.label}</span>
                          <span className="text-gray-900 font-medium text-sm">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 p-8 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center">
                        <Layers className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Core Features</h3>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Interactive Calendar with conflict resolution",
                        "Dashboard with color-coded priorities",
                        "Guest Management with photo upload",
                        "Notifications System with templates",
                        "Responsive UI without external libraries"
                      ].map((feature, index) => (
                        <li key={index} className="flex items-center gap-3 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* Development Timeline - Horizontal */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-20"
              >
                <div className="text-center mb-12">
                  <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                    Timeline
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Development Journey</h2>
                  <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {[
                    { week: "1", title: "Research", desc: "User interviews & sketching" },
                    { week: "2", title: "Wireframes", desc: "Architecture planning" },
                    { week: "3", title: "Core Build", desc: "Component development" },
                    { week: "4", title: "Features", desc: "Feedback integration" },
                    { week: "5", title: "Testing", desc: "Usability & debugging" },
                    { week: "6", title: "Launch", desc: "Polish & deployment" }
                  ].map((phase, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.08 }}
                      className="text-center"
                    >
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3 text-white font-bold">
                        {phase.week}
                      </div>
                      <h4 className="font-bold text-gray-900 text-sm mb-1">{phase.title}</h4>
                      <p className="text-xs text-gray-500">{phase.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Live Demo */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-20"
              >
                <div className="text-center mb-12">
                  <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
                    Live Application
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Try It Yourself</h2>
                  <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="bg-white border border-gray-200 overflow-hidden shadow-xl">
                  <div className="bg-gray-100 border-b border-gray-200 px-6 py-4 flex items-center gap-3">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <div className="flex-1 bg-white px-4 py-2 ml-4 border border-gray-200">
                      <span className="text-sm text-gray-600 font-mono">rooms-sync-viyatarutasart.replit.app</span>
                    </div>
                  </div>
                  
                  <div className="aspect-[16/10] relative overflow-hidden">
                    <iframe
                      src="https://rooms-sync-viyatarutasart.replit.app/"
                      className="w-full h-full border-0"
                      title="RoomSync Live Demo"
                      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                    />
                    <a
                      href="https://rooms-sync-viyatarutasart.replit.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 bg-transparent hover:bg-black/5 transition-colors flex items-center justify-center group"
                    >
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-white px-6 py-3 rounded-full font-medium shadow-lg flex items-center gap-2">
                        <span>Visit Live Site</span>
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Outcomes - Two Column */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="bg-white border border-gray-200 p-8 shadow-lg">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center">
                        <Brain className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Skills Gained</h3>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Scalable React architecture with reusable components",
                        "Efficient state management across modules",
                        "Responsive UI without external libraries",
                        "Form validation and controlled inputs",
                        "State-driven rendering logic"
                      ].map((skill, index) => (
                        <li key={index} className="flex items-center gap-3 text-sm group">
                          <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                            <CheckCircle className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                          </div>
                          <span className="text-gray-700">{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center">
                        <Rocket className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Project Impact</h3>
                    </div>
                    <ul className="space-y-3">
                      {[
                        { bold: "4.7/5 rating", desc: "in anonymous peer evaluation" },
                        { bold: "End-to-end", desc: "from ideation to deployment" },
                        { bold: "User-centered", desc: "backed by research and design" },
                        { bold: "Best practices", desc: "scalable React architecture" },
                        { bold: "CS 4750", desc: "successfully completed final project" }
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-3 text-sm">
                          <ArrowRight className="w-4 h-4 text-primary flex-shrink-0" />
                          <span><strong className="text-gray-900">{item.bold}</strong> <span className="text-gray-600">{item.desc}</span></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* Academic Context */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="bg-gray-50 border border-gray-200 p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Academic Context</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500 w-24 text-sm">Institution</span>
                        <span className="text-gray-900 font-medium">Purdue University</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500 w-24 text-sm">Course</span>
                        <span className="text-gray-900 font-medium">CS 4750 - Web Development with React</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500 w-24 text-sm">Instructor</span>
                        <span className="text-gray-900 font-medium">Hannah Zong</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500 w-24 text-sm">Semester</span>
                        <span className="text-gray-900 font-medium">Spring 2025</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500 w-24 text-sm">Type</span>
                        <span className="text-gray-900 font-medium">Individual Final Project</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500 w-24 text-sm">Duration</span>
                        <span className="text-gray-900 font-medium">6 weeks</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

      {/* Project Details at Bottom */}
      <section className="py-12 border-t border-border/20">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold mb-8 text-primary">Project Details</h2>
            <div className="flex flex-wrap justify-center gap-8 text-sm">
              {project?.duration && (
                <motion.div 
                  className="flex items-center gap-3 bg-background/50 px-6 py-3 rounded-full border border-border hover:border-primary/50 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Clock className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <div className="text-xs text-foreground/60 uppercase tracking-wide">Duration</div>
                    <div className="font-medium text-foreground">{project.duration}</div>
                  </div>
                </motion.div>
              )}
              {project?.role && (
                <motion.div 
                  className="flex items-center gap-3 bg-background/50 px-6 py-3 rounded-full border border-border hover:border-primary/50 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <User className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <div className="text-xs text-foreground/60 uppercase tracking-wide">Role</div>
                    <div className="font-medium text-foreground">{project.role}</div>
                  </div>
                </motion.div>
              )}
              {project?.tools && project.tools.length > 0 && (
                <motion.div 
                  className="flex items-center gap-3 bg-background/50 px-6 py-3 rounded-full border border-border hover:border-primary/50 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Wrench className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <div className="text-xs text-foreground/60 uppercase tracking-wide">Tools</div>
                    <div className="font-medium text-foreground">{project.tools.slice(0, 3).join(", ")}{project.tools.length > 3 ? "..." : ""}</div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Swiss Lock Box Storage — Capstone Detail */}
      {project.id === "swiss-lockbox" && (
        <div className="bg-white">

          {/* Live Site Preview */}
          <section className="py-16 bg-gray-50 border-b border-gray-100">
            <div className="max-w-5xl mx-auto px-6 text-center">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-widest uppercase mb-5">Live Project</span>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">See It Live</h2>
                <p className="text-gray-500 mb-8 max-w-xl mx-auto">The fully delivered, client-approved website is publicly hosted and live.</p>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold hover:bg-primary/90 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  <Globe className="w-5 h-5" />
                  Visit swisslockbox.vercel.app
                  <ExternalLink className="w-4 h-4" />
                </a>
              </motion.div>
            </div>
          </section>

          {/* The Problem */}
          <section className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-14">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-widest uppercase mb-4">The Problem</span>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">No Web Presence, No Trust</h2>
                <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
              </motion.div>

              <div className="grid md:grid-cols-2 gap-10">
                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
                  className="bg-gray-50 border border-gray-100 p-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-3">
                    <Target className="w-5 h-5 text-primary" /> Client Situation
                  </h3>
                  <ul className="space-y-4 text-gray-600 text-sm leading-relaxed">
                    {[
                      "No website — the business existed entirely offline",
                      "Rentals managed through RentCafe, a generic third-party platform with no personalization",
                      "Potential customers had no way to verify legitimacy or learn about the business",
                      "No digital touchpoint to build trust or communicate professionalism",
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="w-2 h-2 bg-primary rounded-full mt-1.5 shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
                  className="bg-primary/5 border border-primary/15 p-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-3">
                    <Lightbulb className="w-5 h-5 text-primary" /> What the Client Wanted
                  </h3>
                  <ul className="space-y-4 text-gray-600 text-sm leading-relaxed">
                    {[
                      "A professional online presence that reflects the business's legitimacy",
                      "A mobile-friendly website accessible to all potential renters",
                      "Direct integration with their existing RentCafe leasing system",
                      "Something simple enough to hand off and maintain independently after the project",
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Project Lifecycle */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-14">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-widest uppercase mb-4">Methodology</span>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">PMBOK + Loose Scrum</h2>
                <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-4" />
                <p className="text-gray-500 max-w-xl mx-auto text-sm">A 30-week project structured across four formal phases with regular client check-ins and internal standby windows for development.</p>
              </motion.div>

              <div className="grid md:grid-cols-4 gap-6 mb-14">
                {[
                  { phase: "01", title: "Initiation", icon: <Rocket className="w-5 h-5" />, desc: "Identified the problem-solution fit, drafted a formal pitch, and got client acceptance." },
                  { phase: "02", title: "Planning", icon: <BookOpen className="w-5 h-5" />, desc: "Created wireframes, held client meetings, drafted a formal agreement, and built the WBS to prevent scope creep." },
                  { phase: "03", title: "Execution", icon: <Code className="w-5 h-5" />, desc: "Used Loose Scrum with consistent status reports and collaborative dev windows. Roles: Front-end, Back-end, UI/UX, Animation." },
                  { phase: "04", title: "Closing", icon: <CheckCircle className="w-5 h-5" />, desc: "Clean-break handoff with asset transfer, client training, and full ownership transferred to the client." },
                ].map((phase, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.12 }}
                    className="bg-white border border-gray-100 p-6 shadow-sm relative overflow-hidden">
                    <div className="text-6xl font-black text-gray-50 absolute -top-2 -right-2 select-none">{phase.phase}</div>
                    <div className="w-10 h-10 bg-primary/10 flex items-center justify-center text-primary mb-4 relative z-10">{phase.icon}</div>
                    <h4 className="font-bold text-gray-900 mb-2 relative z-10">{phase.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed relative z-10">{phase.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Risk Management */}
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: "Risk Transfer", icon: <ArrowRight className="w-4 h-4 text-primary" />, desc: "Client took full responsibility for domain registration and hosting costs — removing financial risk from the team." },
                  { title: "Risk Avoidance", icon: <ArrowRight className="w-4 h-4 text-primary" />, desc: "Deliberately excluded complex features (customer portals, backend systems) that threatened the 30-week timeline." },
                  { title: "Scope Control", icon: <ArrowRight className="w-4 h-4 text-primary" />, desc: "WBS kept the project focused on core deliverables. Adapted design to match the client's traditional, locally-focused brand." },
                ].map((risk, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                    className="bg-white border border-gray-100 p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      {risk.icon}
                      <span className="font-semibold text-gray-900 text-sm">{risk.title}</span>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{risk.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* My Role */}
          <section className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-14">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-widest uppercase mb-4">Group Project — My Role</span>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">UI/UX Designer on a 4-Person Team</h2>
                <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-4" />
                <p className="text-gray-500 max-w-xl mx-auto text-sm">This was a collaborative capstone project. Each team member owned a specific discipline. My contribution was UI/UX design — from wireframes through final visual design.</p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-10 mb-12">
                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                  <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <Palette className="w-5 h-5 text-primary" /> UI/UX Responsibilities
                  </h3>
                  <ul className="space-y-4 text-gray-600 text-sm leading-relaxed">
                    {[
                      "Led wireframing and visual design to match the client's traditional, locally-focused brand identity",
                      "Prioritized mobile-friendly layouts to ensure accessibility across all devices",
                      "Designed a simple, clean aesthetic — high quality without unnecessary complexity",
                      "Collaborated closely with front-end and animation team members during execution",
                      "Participated in client meetings to gather feedback and refine designs through iteration",
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
                  className="bg-gray-50 border border-gray-100 p-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary" /> Team Roles
                  </h3>
                  <div className="space-y-4">
                    {[
                      { name: "Viyata Ruta", role: "UI/UX Design", note: "Wireframes, visual design, mobile layout", isMe: true },
                      { name: "Brian Barnes", role: "Web Programming", note: "Front-end implementation" },
                      { name: "Colin Subler", role: "Web Programming", note: "Back-end, hosting, file structure" },
                      { name: "Justice Johnson", role: "Animation", note: "Motion and interactive elements" },
                    ].map((member, i) => (
                      <div key={i} className={`flex justify-between items-center py-3 border-b border-gray-100 last:border-0 ${member.isMe ? "text-primary" : "text-gray-700"}`}>
                        <div>
                          <span className={`text-sm font-semibold block ${member.isMe ? "text-primary" : "text-gray-900"}`}>{member.name}</span>
                          <span className={`text-xs ${member.isMe ? "text-primary/70" : "text-gray-400"}`}>{member.role}</span>
                        </div>
                        <span className="text-xs text-gray-400 text-right max-w-[140px]">{member.note}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Lessons Learned */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-14">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-widest uppercase mb-4">Reflection</span>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Lessons Learned</h2>
                <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
              </motion.div>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { icon: <Users className="w-5 h-5 text-primary" />, title: "Communication is Everything", desc: "Regular team check-ins and client meetings kept everyone aligned across a 30-week timeline. Async tools (MS Teams, shared docs) filled the gaps between live sessions." },
                  { icon: <FileText className="w-5 h-5 text-primary" />, title: "Legal Clarity Matters", desc: "Even as a pro-bono class project, we formalized ownership rights. The client received the website; the team retained portfolio rights. An 'as-is' clause protected the team post-handoff." },
                  { icon: <Grid3X3 className="w-5 h-5 text-primary" />, title: "Frameworks Save Projects", desc: "PMBOK and Agile methodologies made a 30-week scope manageable. Breaking work into a WBS prevented feature creep and kept the delivery focused on what actually mattered." },
                ].map((lesson, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
                    className="bg-white border border-gray-100 p-7 shadow-sm">
                    <div className="w-10 h-10 bg-primary/10 flex items-center justify-center mb-5">{lesson.icon}</div>
                    <h4 className="font-bold text-gray-900 mb-3">{lesson.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{lesson.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Outcome Banner */}
          <section className="py-20 bg-primary">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                <CheckCircle className="w-12 h-12 text-white mx-auto mb-6" />
                <h2 className="text-4xl font-bold text-white mb-6">Delivered & Handed Off</h2>
                <p className="text-white/85 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
                  Client approved the final website. Assets, files, and training were transferred in a clean-break handoff. The site is fully live, mobile-friendly, and integrated with RentCafe for leasing.
                </p>
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                  {["Client Approval", "Asset Transfer", "Client Training", "Mobile Responsive", "RentCafe Integration", "Fully Hosted"].map((d, i) => (
                    <span key={i} className="px-4 py-2 bg-white/20 text-white text-sm rounded-full font-medium border border-white/30">{d}</span>
                  ))}
                </div>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-semibold hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                  >
                    <Globe className="w-5 h-5" />
                    Visit Live Site
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </motion.div>
            </div>
          </section>
        </div>
      )}

      {/* Maya Fairy Environment */}
      {project.id === "maya-fairy-environment" && (
        <>
          {/* Overview */}
          <section className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-16">
                <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">3D Experience Design · 2025</span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Overview</h2>
                <div className="w-16 h-1 bg-primary mb-8" />
                <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mb-4">
                  A stylized fantasy tabletop environment designed in Autodesk Maya, exploring immersive world-building, interaction-focused design, and iterative creative development through a toy-inspired play experience.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">
                  This project was developed around the challenge of designing a marketable children's toy-table environment that balanced creativity, interaction, and visual cohesion. Inspired by collectible fantasy playsets and modular storytelling environments, the project focused on transforming an initial concept into a fully realized miniature world through structured iteration, technical refinement, and experience-driven design decisions.
                </p>
              </motion.div>

              {/* Hero / Final Render */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="w-full mb-16 overflow-hidden bg-black">
                <img src="/attached_assets/Screenshot_2026-05-20_at_6.36.12_PM_1779327387036.png" alt="Maya Fairy Environment — final render" className="w-full object-contain max-h-[600px]" />
              </motion.div>

              {/* Project Brief */}
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="grid lg:grid-cols-5 gap-8 items-start mb-20">
                <div className="lg:col-span-2">
                  <div className="w-14 h-14 bg-primary/10 flex items-center justify-center mb-5">
                    <Target className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Project Brief</h3>
                  <div className="w-12 h-1 bg-primary" />
                </div>
                <div className="lg:col-span-3 bg-gray-50 border border-gray-200 p-8">
                  <p className="text-gray-700 leading-relaxed mb-6">Design a children's toy-table environment that functions as a marketable and interactive playset experience.</p>
                  <ul className="space-y-3">
                    {[
                      "Base table area beginning at 75 cm × 2.5 cm × 150 cm",
                      "Integration of kinetic tracks for marbles, trains, or cars",
                      "Use of simplified toy-style modeling techniques",
                      "Strong emphasis on creativity, interaction, and visual appeal"
                    ].map((req, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                        <span className="text-sm text-gray-700 leading-relaxed">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Metadata: Role / Focus / Tools */}
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="grid md:grid-cols-3 gap-6 mb-4">
                {[
                  { title: "Role", items: ["Environment Designer", "3D Modeler", "Texture Artist", "Visual Development"] },
                  { title: "Focus Areas", items: ["Environmental Storytelling", "Experience Design", "Iterative Design Process", "3D Modeling", "UV Mapping & Texturing", "Modular Systems Design"] },
                  { title: "Tools", items: ["Autodesk Maya", "UV Mapping", "Texture Mapping", "Rendering", "Sketchfab"] }
                ].map((col, i) => (
                  <div key={i} className="bg-gray-50 border border-gray-200 p-6">
                    <p className="text-xs font-sans tracking-[0.25em] uppercase text-[#6B6A66] mb-4">{col.title}</p>
                    <ul className="space-y-2">
                      {col.items.map((item, j) => (
                        <li key={j} className="text-sm text-gray-700">{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Project Approach */}
          <section className="py-24 bg-gray-50 border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Overall Project Approach</h2>
                <div className="w-16 h-1 bg-primary mb-8" />
                <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mb-4">
                  This project focused on designing and developing a stylized tabletop environment that balanced creativity, interaction, and cohesive world-building within a toy-inspired experience. The overall approach emphasized iterative development, structured asset planning, and experience-driven design to create an environment that felt visually engaging, intuitive, and marketable as a children's playset concept.
                </p>
                <p className="text-gray-600 leading-relaxed max-w-3xl">
                  The process began with defining the core experience goals — play value, environmental flow, modularity, and visual consistency. Early development prioritized rapid concept exploration and simplified blockouts to evaluate composition, scale, and interaction pathways before moving into higher-detail refinement.
                </p>
              </motion.div>

              {/* Phase timeline */}
              <div className="grid md:grid-cols-4 gap-4 mb-12">
                {[
                  { n: "01", label: "Concept & References" },
                  { n: "02", label: "Modular Asset Dev" },
                  { n: "03", label: "Grayscale Blockouts" },
                  { n: "04", label: "UV Mapping" },
                  { n: "05", label: "Texture & Materials" },
                  { n: "06", label: "Environment Assembly" },
                  { n: "07", label: "Lighting & Rendering" },
                  { n: "08", label: "Final Output" }
                ].map((phase, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }} className="bg-white border border-gray-200 p-4">
                    <span className="text-2xl font-bold text-primary/30 font-serif">{phase.n}</span>
                    <p className="text-sm text-gray-700 mt-2 leading-snug">{phase.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Process placeholder image */}
              <div className="w-full bg-[#F5F3EF] border border-gray-200 flex items-center justify-center" style={{ height: 360 }}>
                <p className="text-[#6B6A66] text-sm tracking-[0.2em] uppercase">Process Collage — Image Pending</p>
              </div>
            </div>
          </section>

          {/* Inspiration & Blockouts */}
          <section className="py-24 bg-white border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-16 mb-20">
                {/* Inspiration */}
                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">Inspiration & Planning</h2>
                  <div className="w-12 h-1 bg-primary mb-6" />
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Inspiration gathering centered on fantasy-inspired toy environments, collectible playsets, and stylized natural forms. Planning focused on identifying how individual objects and environmental systems could work together to create a cohesive interactive experience.
                  </p>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#6B6A66] mb-3">Key Assets Planned</p>
                  <div className="flex flex-wrap gap-2">
                    {["Treehouse centerpiece", "Mushroom structures", "Log house", "Sign-post systems", "Butterfly stones", "Snail rock formations", "Acorn structures", "Bridges", "Flowers & foliage"].map((a, i) => (
                      <span key={i} className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-xs text-gray-700">{a}</span>
                    ))}
                  </div>
                </motion.div>

                {/* Blockouts */}
                <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">Blockouts & Form Exploration</h2>
                  <div className="w-12 h-1 bg-primary mb-6" />
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Early development emphasized rapid iteration through primitive blockouts and grayscale modeling to establish object scale, environmental balance, shape language, visual hierarchy, and interaction pathways.
                  </p>
                  <ul className="space-y-3">
                    {["Object scale and proportion", "Environmental balance", "Shape language and silhouettes", "Visual hierarchy", "Interaction pathways"].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Image placeholders */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#F5F3EF] border border-gray-200 flex items-center justify-center" style={{ height: 300 }}>
                  <p className="text-[#6B6A66] text-sm tracking-[0.2em] uppercase">Inspiration Board — Image Pending</p>
                </div>
                <div className="bg-[#F5F3EF] border border-gray-200 flex items-center justify-center" style={{ height: 300 }}>
                  <p className="text-[#6B6A66] text-sm tracking-[0.2em] uppercase">Grayscale Blockout — Image Pending</p>
                </div>
              </div>
            </div>
          </section>

          {/* UV Mapping & Texture */}
          <section className="py-24 bg-gray-50 border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Technical Development</h2>
                <div className="w-16 h-1 bg-primary" />
              </motion.div>

              <div className="grid lg:grid-cols-2 gap-8 mb-12">
                <div className="bg-white border border-gray-200 p-8">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center">
                      <Settings className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">UV Mapping</h3>
                  </div>
                  <ul className="space-y-3">
                    {["UV mapping", "Topology refinement", "Texture application", "Modular asset consistency", "Environmental composition", "Scene optimization"].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white border border-gray-200 p-8">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center">
                      <Palette className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Texture & Materials</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    Texture experimentation focused on creating a stylized fantasy aesthetic inspired by toy materials, painted surfaces, and whimsical natural environments.
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Materials were developed to reinforce warmth, playfulness, readability, and environmental cohesion — combining stylized wood textures, organic surface details, and soft color variation to support the fantasy atmosphere.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#F5F3EF] border border-gray-200 flex items-center justify-center" style={{ height: 280 }}>
                  <p className="text-[#6B6A66] text-sm tracking-[0.2em] uppercase">UV Map — Image Pending</p>
                </div>
                <div className="bg-[#F5F3EF] border border-gray-200 flex items-center justify-center" style={{ height: 280 }}>
                  <p className="text-[#6B6A66] text-sm tracking-[0.2em] uppercase">Texture Detail — Image Pending</p>
                </div>
              </div>
            </div>
          </section>

          {/* Environment Assembly & Final */}
          <section className="py-24 bg-white border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Final Outcome</h2>
                <div className="w-16 h-1 bg-primary mb-8" />
                <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">
                  The final result is a fully realized fantasy tabletop environment that combines stylized modeling, immersive storytelling, and interaction-focused design into a cohesive miniature world.
                </p>
              </motion.div>

              {/* Final image */}
              <div className="w-full overflow-hidden bg-black mb-12">
                <img src="/attached_assets/Screenshot_2026-05-20_at_6.36.12_PM_1779327387036.png" alt="Maya Fairy Environment — final cinematic render" className="w-full object-contain max-h-[600px]" />
              </div>

              {/* Outcome checklist */}
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-xs tracking-[0.25em] uppercase text-[#6B6A66] mb-4">The Environment Demonstrates</p>
                  <ul className="space-y-3">
                    {["Iterative creative development", "Systems-oriented thinking", "Modular environment design", "Technical Maya workflows", "Environmental storytelling", "Experience-focused design strategy"].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs tracking-[0.25em] uppercase text-[#6B6A66] mb-4">Designed to Function As</p>
                  <ul className="space-y-3">
                    {["A collectible toy-inspired concept", "An interactive miniature world", "A stylized storytelling environment", "A cohesive fantasy play experience"].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Navigation to other projects */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Explore More Projects</h2>
            <div className="w-24 h-1 bg-white mx-auto rounded-full" />
          </motion.div>

          {/* Other Projects Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {projects.filter(p => p.id !== project?.id).map((otherProject, index) => (
              <motion.div
                key={otherProject.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-gray-100/20 blur-xl group-hover:blur-2xl opacity-60 group-hover:opacity-100 transition-all duration-500" />
                <Link href={`/project/${otherProject.id}`}>
                  <div className="relative bg-background/90 backdrop-blur-md border border-white/20 overflow-hidden hover:border-white/50 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-white/10">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={otherProject.imageUrl}
                        alt={otherProject.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-white transition-colors duration-300">
                        {otherProject.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {otherProject.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-white/20 text-white text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm text-foreground/70 line-clamp-2">
                        {otherProject.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <Link href="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <Button size="lg" className="group bg-white hover:bg-gray-100 text-black">
                View All Projects
                <ExternalLink className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}