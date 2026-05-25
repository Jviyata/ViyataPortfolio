import { useEffect } from 'react';
import { useLocation } from 'wouter';

// Generate a session ID for the visitor
const getSessionId = () => {
  let sessionId = sessionStorage.getItem('visitor_session_id');
  if (!sessionId) {
    sessionId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('visitor_session_id', sessionId);
  }
  return sessionId;
};

// Get visitor location (simplified)
const getVisitorLocation = () => {
  return 'Unknown'; // In a real app, you'd use an IP geolocation service
};

export const useAnalytics = () => {
  const [location] = useLocation();

  useEffect(() => {
    const trackVisitor = async () => {
      const sessionId = getSessionId();
      const isNewSession = !sessionStorage.getItem('visitor_tracked');
      
      // Track new visitor
      if (isNewSession) {
        try {
          await fetch('/api/analytics/visitor', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              sessionId,
              userAgent: navigator.userAgent,
              location: getVisitorLocation(),
            }),
          });
          sessionStorage.setItem('visitor_tracked', 'true');
        } catch (error) {
          console.error('Failed to track visitor:', error);
        }
      }

      // Track page view
      try {
        await fetch('/api/analytics/pageview', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            sessionId,
            page: location || '/',
          }),
        });
      } catch (error) {
        console.error('Failed to track page view:', error);
      }
    };

    trackVisitor();
  }, [location]);
};