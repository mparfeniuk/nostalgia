/**
 * Утиліти для дебагу Google Maps API
 */

export const debugGoogleMaps = () => {
  const debugInfo: Record<string, any> = {
    timestamp: new Date().toISOString(),
    apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY ? 'Set' : 'Missing',
    googleMapsLoaded: typeof google !== 'undefined',
    streetViewAvailable: typeof google !== 'undefined' && typeof google.maps !== 'undefined' && typeof google.maps.StreetViewPanorama !== 'undefined',
    networkRequests: [] as any[],
  };

  // Перевірити Network requests
  if (typeof window !== 'undefined' && window.performance) {
    const resources = window.performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    debugInfo.networkRequests = resources
      .filter((r: any) => 
        r.name.includes('maps.googleapis.com') || 
        r.name.includes('lh3.ggpht.com') ||
        r.name.includes('ggpht.com')
      )
      .map((r: any) => ({
        url: r.name,
        status: (r as any).responseStatus || 'unknown',
        duration: r.duration,
        size: r.transferSize,
      }));
  }

  // Перевірити помилки в консолі
  const errors: string[] = [];
  const originalError = console.error;
  console.error = (...args: any[]) => {
    const errorMsg = args.join(' ');
    if (errorMsg.includes('429') || errorMsg.includes('Google Maps') || errorMsg.includes('Street View')) {
      errors.push(errorMsg);
    }
    originalError.apply(console, args);
  };

  debugInfo.recentErrors = errors;

  return debugInfo;
};

export const logDebugInfo = () => {
  const info = debugGoogleMaps();
  console.group('🔍 Google Maps Debug Info');
  console.log('API Key:', info.apiKey);
  console.log('Google Maps Loaded:', info.googleMapsLoaded);
  console.log('Street View Available:', info.streetViewAvailable);
  console.log('Network Requests:', info.networkRequests);
  console.log('Recent Errors:', info.recentErrors);
  console.groupEnd();
  return info;
};

export const checkApiKeyInUrl = () => {
  if (typeof window === 'undefined') return null;
  
  const scripts = document.querySelectorAll('script[src*="maps.googleapis.com"]');
  const apiKeys: string[] = [];
  
  scripts.forEach((script) => {
    const src = script.getAttribute('src');
    if (src) {
      const match = src.match(/[?&]key=([^&]+)/);
      if (match) {
        apiKeys.push(match[1]);
      }
    }
  });
  
  return {
    found: apiKeys.length > 0,
    keys: apiKeys,
    matchesEnv: apiKeys.some(key => key === import.meta.env.VITE_GOOGLE_MAPS_API_KEY),
  };
};

