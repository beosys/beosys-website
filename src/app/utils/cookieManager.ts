// Cookie Manager - Sistema de gestión de cookies conforme RGPD/LSSI-CE

export interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: number;
}

export class CookieManager {
  private static CONSENT_KEY = 'beosys_cookie_consent';
  private static CONSENT_VERSION = '1.0';
  
  // Obtener preferencias actuales
  static getPreferences(): CookiePreferences | null {
    try {
      const stored = localStorage.getItem(this.CONSENT_KEY);
      if (!stored) return null;
      
      const data = JSON.parse(stored);
      // Verificar versión del consentimiento
      if (data.version !== this.CONSENT_VERSION) {
        return null; // Requiere nuevo consentimiento si cambia la versión
      }
      
      return data.preferences;
    } catch {
      return null;
    }
  }
  
  // Guardar preferencias
  static savePreferences(preferences: CookiePreferences): void {
    const data = {
      version: this.CONSENT_VERSION,
      preferences,
      savedAt: new Date().toISOString()
    };
    localStorage.setItem(this.CONSENT_KEY, JSON.stringify(data));
    
    // Aplicar inmediatamente las preferencias
    this.applyPreferences(preferences);
  }
  
  // Aplicar preferencias (bloquear/permitir cookies)
  static applyPreferences(preferences: CookiePreferences): void {
    // Limpiar cookies no permitidas
    if (!preferences.analytics) {
      this.deleteCookiesByCategory('analytics');
    }
    
    if (!preferences.marketing) {
      this.deleteCookiesByCategory('marketing');
    }
    
    // Cargar scripts según preferencias
    if (preferences.analytics) {
      this.loadAnalyticsScripts();
    }
    
    if (preferences.marketing) {
      this.loadMarketingScripts();
    }
    
    // Disparar evento para que otros componentes reaccionen
    window.dispatchEvent(new CustomEvent('cookiePreferencesChanged', { 
      detail: preferences 
    }));
  }
  
  // Eliminar cookies por categoría
  static deleteCookiesByCategory(category: 'analytics' | 'marketing'): void {
    const cookiesToDelete = this.getCookieNamesByCategory(category);
    
    cookiesToDelete.forEach(cookieName => {
      // Eliminar cookie en todos los dominios posibles
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname};`;
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${window.location.hostname};`;
    });
    
    // Limpiar localStorage y sessionStorage relacionados
    this.clearStorageByCategory(category);
  }
  
  // Obtener nombres de cookies por categoría
  static getCookieNamesByCategory(category: 'analytics' | 'marketing'): string[] {
    const categories = {
      analytics: [
        '_ga', '_gat', '_gid', // Google Analytics
        '_ga_*',
        '__utma', '__utmb', '__utmc', '__utmt', '__utmz', // Google Analytics antiguo
        '_hjid', '_hjIncludedInSample', // Hotjar
        'mp_*', // Mixpanel
      ],
      marketing: [
        '_fbp', '_fbc', 'fr', // Facebook
        'IDE', 'test_cookie', // Google DoubleClick
        'ads/ga-audiences', // Google Ads
        'YSC', 'VISITOR_INFO1_LIVE', 'PREF', // YouTube
        'bcookie', 'lidc', 'UserMatchHistory', // LinkedIn
      ]
    };
    
    return categories[category] || [];
  }
  
  // Limpiar storage por categoría
  static clearStorageByCategory(category: 'analytics' | 'marketing'): void {
    const patterns = {
      analytics: ['_ga', '_gat', '_gid', 'analytics', 'hjid'],
      marketing: ['_fb', 'ads', 'marketing', 'utm_']
    };
    
    const relevantPatterns = patterns[category] || [];
    
    // Limpiar localStorage
    Object.keys(localStorage).forEach(key => {
      if (relevantPatterns.some(pattern => key.includes(pattern))) {
        localStorage.removeItem(key);
      }
    });
    
    // Limpiar sessionStorage
    Object.keys(sessionStorage).forEach(key => {
      if (relevantPatterns.some(pattern => key.includes(pattern))) {
        sessionStorage.removeItem(key);
      }
    });
  }
  
  // Cargar scripts de analytics
  static loadAnalyticsScripts(): void {
    // Google Analytics (ejemplo)
    // Descomentar y añadir tu ID real cuando lo necesites
    /*
    if (!document.querySelector('[data-analytics-loaded]')) {
      const script = document.createElement('script');
      script.src = 'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID';
      script.async = true;
      script.setAttribute('data-analytics-loaded', 'true');
      document.head.appendChild(script);
      
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'GA_MEASUREMENT_ID', {
        anonymize_ip: true,
        cookie_flags: 'SameSite=None;Secure'
      });
    }
    */
    
    console.log('Analytics scripts enabled');
  }
  
  // Cargar scripts de marketing
  static loadMarketingScripts(): void {
    // Facebook Pixel, Google Ads, etc. (ejemplo)
    /*
    if (!document.querySelector('[data-marketing-loaded]')) {
      // Aquí irían tus scripts de marketing
      console.log('Marketing scripts enabled');
    }
    */
    
    console.log('Marketing scripts enabled');
  }
  
  // Verificar si necesita mostrar banner
  static needsConsent(): boolean {
    return this.getPreferences() === null;
  }
  
  // Revocar consentimiento
  static revokeConsent(): void {
    localStorage.removeItem(this.CONSENT_KEY);
    
    // Limpiar todas las cookies no necesarias
    this.deleteCookiesByCategory('analytics');
    this.deleteCookiesByCategory('marketing');
    
    // Recargar página para aplicar cambios
    window.location.reload();
  }
  
  // Presets rápidos
  static acceptAll(): CookiePreferences {
    return {
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: Date.now()
    };
  }
  
  static acceptNecessaryOnly(): CookiePreferences {
    return {
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: Date.now()
    };
  }
  
  static rejectAll(): CookiePreferences {
    return {
      necessary: true, // Las necesarias siempre están activas
      analytics: false,
      marketing: false,
      timestamp: Date.now()
    };
  }
}

// Tipo global para window.dataLayer
declare global {
  interface Window {
    dataLayer: any[];
  }
}
