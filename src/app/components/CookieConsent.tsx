import { useState, useEffect } from 'react';
import { X, Cookie, Shield, Settings, ChevronDown, ChevronUp, ExternalLink, Info } from 'lucide-react';
import { CookieManager, CookiePreferences } from '../utils/cookieManager';
import { LegalModal } from './LegalModal';
import { PoliticaCookiesContent } from './legal/PoliticaCookiesContent';
import { PoliticaPrivacidadContent } from './legal/PoliticaPrivacidadContent';
import { AvisoLegalContent } from './legal/AvisoLegalContent';

interface CookieConsentProps {
  forceOpen?: boolean;
  onForceOpenChange?: (open: boolean) => void;
}

export function CookieConsent({ forceOpen = false, onForceOpenChange }: CookieConsentProps = {}) {
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [showPolicyCookies, setShowPolicyCookies] = useState(false);
  const [showPolicyPrivacy, setShowPolicyPrivacy] = useState(false);
  const [showAvisoLegal, setShowAvisoLegal] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false,
    timestamp: Date.now()
  });
  
  // Expandir/colapsar secciones
  const [expandedSections, setExpandedSections] = useState({
    necessary: false,
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    // Verificar si necesita mostrar el banner
    if (CookieManager.needsConsent()) {
      setShowBanner(true);
    } else {
      // Cargar preferencias existentes
      const existing = CookieManager.getPreferences();
      if (existing) {
        setPreferences(existing);
        CookieManager.applyPreferences(existing);
      }
    }
  }, []);

  // Manejar forceOpen
  useEffect(() => {
    if (forceOpen) {
      setShowBanner(true);
      setShowPreferences(true);
      // Cargar preferencias existentes si las hay
      const existing = CookieManager.getPreferences();
      if (existing) {
        setPreferences(existing);
      }
    }
  }, [forceOpen]);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleToggle = (category: keyof CookiePreferences) => {
    if (category === 'necessary') return; // No se puede desactivar
    
    setPreferences(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const handleAcceptAll = () => {
    const prefs = CookieManager.acceptAll();
    CookieManager.savePreferences(prefs);
    setShowBanner(false);
    setShowPreferences(false);
    if (onForceOpenChange) onForceOpenChange(false);
  };

  const handleAcceptNecessary = () => {
    const prefs = CookieManager.acceptNecessaryOnly();
    CookieManager.savePreferences(prefs);
    setShowBanner(false);
    setShowPreferences(false);
    if (onForceOpenChange) onForceOpenChange(false);
  };

  const handleRejectAll = () => {
    const prefs = CookieManager.rejectAll();
    CookieManager.savePreferences(prefs);
    setShowBanner(false);
    setShowPreferences(false);
    if (onForceOpenChange) onForceOpenChange(false);
  };

  const handleSavePreferences = () => {
    CookieManager.savePreferences(preferences);
    setShowBanner(false);
    setShowPreferences(false);
    if (onForceOpenChange) onForceOpenChange(false);
  };

  if (!showBanner && !forceOpen) return null;

  return (
    <>
      {/* Overlay */}
      {showPreferences && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
          onClick={() => setShowPreferences(false)}
        />
      )}

      {/* Cookie Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-white border-2 border-gray-200 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Gradient decoration */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary"></div>
            
            <div className="p-6 sm:p-8">
              {!showPreferences ? (
                // ========== BANNER SIMPLE ==========
                <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
                  <div className="flex gap-5 items-start flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Cookie className="w-6 h-6 text-accent" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-primary mb-2">
                        🍪 Utilizamos cookies
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-3">
                        Utilizamos cookies propias y de terceros para mejorar su experiencia de navegación, 
                        analizar el tráfico del sitio web y personalizar el contenido según lo establecido 
                        en el <strong>RGPD</strong> y la <strong>LSSI-CE</strong>.
                      </p>
                      <p className="text-sm text-gray-600">
                        Puede aceptar todas las cookies, configurar sus preferencias o rechazarlas. 
                        Para más información, consulte nuestra{' '}
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            setShowPolicyCookies(true);
                          }}
                          className="text-accent hover:underline font-semibold"
                        >
                          Política de Cookies
                        </button>
                        {' '}y{' '}
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            setShowPolicyPrivacy(true);
                          }}
                          className="text-accent hover:underline font-semibold"
                        >
                          Política de Privacidad
                        </button>.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:flex-shrink-0">
                    <button
                      onClick={() => setShowPreferences(true)}
                      className="px-6 py-3 bg-white border-2 border-gray-200 hover:border-accent/50 text-gray-700 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap hover:shadow-lg"
                    >
                      <Settings className="w-4 h-4" />
                      <span>Configurar</span>
                    </button>
                    <button
                      onClick={handleAcceptNecessary}
                      className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap hover:shadow-lg"
                    >
                      Solo necesarias
                    </button>
                    <button
                      onClick={handleAcceptAll}
                      className="px-6 py-3 bg-gradient-to-r from-accent to-orange-500 hover:from-accent/90 hover:to-orange-500/90 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-accent/20 whitespace-nowrap hover:shadow-xl hover:shadow-accent/30"
                    >
                      Aceptar todas
                    </button>
                  </div>
                </div>
              ) : (
                // ========== PANEL DE PREFERENCIAS ==========
                <div className="relative">
                  <button
                    onClick={() => setShowPreferences(false)}
                    className="absolute top-0 right-0 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Cerrar"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Shield className="w-6 h-6 text-accent" strokeWidth={1.5} />
                      <h3 className="text-2xl font-bold text-primary">
                        Centro de Preferencias de Cookies
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      Cuando visita cualquier sitio web, este puede almacenar o recuperar información en su 
                      navegador, principalmente en forma de cookies. Esta información puede ser sobre usted, 
                      sus preferencias o su dispositivo, y se utiliza principalmente para que el sitio funcione 
                      correctamente.
                    </p>
                    <div className="flex items-start gap-2 p-4 bg-blue-50 border border-blue-200 rounded-xl text-sm text-gray-700">
                      <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <p>
                        <strong>Información importante:</strong> Las cookies necesarias son obligatorias para el 
                        correcto funcionamiento del sitio web y no pueden ser desactivadas. Tiene derecho a 
                        aceptar, rechazar o configurar el resto de cookies según el{' '}
                        <strong>Reglamento General de Protección de Datos (RGPD)</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    {/* ===== COOKIES NECESARIAS ===== */}
                    <div className="border-2 border-gray-200 rounded-2xl overflow-hidden">
                      <div className="p-5 bg-gray-50">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3 flex-1">
                            <Shield className="w-5 h-5 text-primary" strokeWidth={2} />
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-bold text-primary">Cookies Necesarias</h4>
                                <span className="px-2 py-0.5 bg-primary text-white text-xs rounded-full font-semibold">
                                  Siempre Activas
                                </span>
                              </div>
                              <p className="text-sm text-gray-600">
                                Estas cookies son esenciales para el funcionamiento del sitio web
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-6 bg-primary rounded-full flex items-center justify-end px-1 cursor-not-allowed">
                              <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
                            </div>
                            <button
                              onClick={() => toggleSection('necessary')}
                              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-white rounded-lg transition-colors"
                            >
                              {expandedSections.necessary ? (
                                <ChevronUp className="w-5 h-5" />
                              ) : (
                                <ChevronDown className="w-5 h-5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                      {expandedSections.necessary && (
                        <div className="p-5 bg-white border-t-2 border-gray-200">
                          <div className="space-y-3 text-sm text-gray-600">
                            <p>
                              <strong className="text-gray-900">Finalidad:</strong> Estas cookies son estrictamente 
                              necesarias para proporcionarle servicios disponibles a través de nuestro sitio web y 
                              para usar algunas de sus funciones.
                            </p>
                            <p>
                              <strong className="text-gray-900">Cookies utilizadas:</strong> Cookies de sesión, 
                              preferencias de usuario, seguridad y autenticación.
                            </p>
                            <p>
                              <strong className="text-gray-900">Duración:</strong> Sesión (se eliminan al cerrar 
                              el navegador) o hasta 1 año.
                            </p>
                            <p>
                              <strong className="text-gray-900">Base legal:</strong> Interés legítimo (RGPD Art. 6.1.f) 
                              - necesarias para la prestación del servicio solicitado.
                            </p>
                            <div className="pt-2 border-t border-gray-200">
                              <p className="text-xs text-gray-500">
                                Ejemplos: <code className="bg-gray-100 px-1 py-0.5 rounded">beosys_cookie_consent</code>, 
                                cookies de sesión del servidor.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* ===== COOKIES ANALÍTICAS ===== */}
                    <div className="border-2 border-gray-200 rounded-2xl overflow-hidden">
                      <div className="p-5 bg-white">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3 flex-1">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              preferences.analytics 
                                ? 'bg-gradient-to-br from-accent/10 to-primary/10' 
                                : 'bg-gray-100'
                            }`}>
                              <svg className={`w-5 h-5 ${preferences.analytics ? 'text-accent' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                              </svg>
                            </div>
                            <div>
                              <h4 className="font-bold text-primary mb-1">Cookies Analíticas y de Rendimiento</h4>
                              <p className="text-sm text-gray-600">
                                Nos ayudan a entender cómo los visitantes interactúan con el sitio web
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => handleToggle('analytics')}
                              className={`w-12 h-6 rounded-full flex items-center transition-all duration-300 ${
                                preferences.analytics 
                                  ? 'bg-accent justify-end' 
                                  : 'bg-gray-300 justify-start'
                              } px-1 cursor-pointer hover:shadow-lg`}
                            >
                              <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
                            </button>
                            <button
                              onClick={() => toggleSection('analytics')}
                              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                            >
                              {expandedSections.analytics ? (
                                <ChevronUp className="w-5 h-5" />
                              ) : (
                                <ChevronDown className="w-5 h-5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                      {expandedSections.analytics && (
                        <div className="p-5 bg-gray-50 border-t-2 border-gray-200">
                          <div className="space-y-3 text-sm text-gray-600">
                            <p>
                              <strong className="text-gray-900">Finalidad:</strong> Estas cookies recopilan información 
                              sobre cómo los usuarios utilizan el sitio web, por ejemplo qué páginas visitan con más 
                              frecuencia y si reciben mensajes de error. Estas cookies no recopilan información que 
                              identifique a un visitante individual.
                            </p>
                            <p>
                              <strong className="text-gray-900">Proveedores:</strong> Google Analytics, Hotjar, 
                              Microsoft Clarity, u otras herramientas de análisis similares.
                            </p>
                            <p>
                              <strong className="text-gray-900">Datos recopilados:</strong> Páginas visitadas, tiempo 
                              en el sitio, fuente de tráfico, dispositivo utilizado, ubicación aproximada (país/ciudad), 
                              interacciones con elementos del sitio.
                            </p>
                            <p>
                              <strong className="text-gray-900">Duración:</strong> Hasta 2 años.
                            </p>
                            <p>
                              <strong className="text-gray-900">Base legal:</strong> Consentimiento explícito (RGPD Art. 6.1.a).
                            </p>
                            <div className="pt-2 border-t border-gray-200">
                              <p className="text-xs text-gray-500">
                                Ejemplos: <code className="bg-white px-1 py-0.5 rounded">_ga</code>, 
                                <code className="bg-white px-1 py-0.5 rounded ml-1">_gid</code>, 
                                <code className="bg-white px-1 py-0.5 rounded ml-1">_gat</code>
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* ===== COOKIES DE MARKETING ===== */}
                    <div className="border-2 border-gray-200 rounded-2xl overflow-hidden">
                      <div className="p-5 bg-white">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3 flex-1">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              preferences.marketing 
                                ? 'bg-gradient-to-br from-accent/10 to-primary/10' 
                                : 'bg-gray-100'
                            }`}>
                              <svg className={`w-5 h-5 ${preferences.marketing ? 'text-accent' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                              </svg>
                            </div>
                            <div>
                              <h4 className="font-bold text-primary mb-1">Cookies de Marketing y Publicidad</h4>
                              <p className="text-sm text-gray-600">
                                Se utilizan para rastrear visitantes y mostrar anuncios relevantes
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => handleToggle('marketing')}
                              className={`w-12 h-6 rounded-full flex items-center transition-all duration-300 ${
                                preferences.marketing 
                                  ? 'bg-accent justify-end' 
                                  : 'bg-gray-300 justify-start'
                              } px-1 cursor-pointer hover:shadow-lg`}
                            >
                              <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
                            </button>
                            <button
                              onClick={() => toggleSection('marketing')}
                              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                            >
                              {expandedSections.marketing ? (
                                <ChevronUp className="w-5 h-5" />
                              ) : (
                                <ChevronDown className="w-5 h-5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                      {expandedSections.marketing && (
                        <div className="p-5 bg-gray-50 border-t-2 border-gray-200">
                          <div className="space-y-3 text-sm text-gray-600">
                            <p>
                              <strong className="text-gray-900">Finalidad:</strong> Estas cookies se utilizan para 
                              rastrear visitantes a través de diferentes sitios web con el fin de mostrar anuncios 
                              relevantes y personalizados. También pueden limitar el número de veces que ve un anuncio 
                              y ayudar a medir la efectividad de las campañas publicitarias.
                            </p>
                            <p>
                              <strong className="text-gray-900">Proveedores:</strong> Google Ads, Facebook Pixel, 
                              LinkedIn Insight Tag, Twitter Ads, u otras plataformas publicitarias.
                            </p>
                            <p>
                              <strong className="text-gray-900">Datos recopilados:</strong> Comportamiento de navegación, 
                              intereses inferidos, interacciones con anuncios, conversiones, datos demográficos.
                            </p>
                            <p>
                              <strong className="text-gray-900">Duración:</strong> Hasta 2 años.
                            </p>
                            <p>
                              <strong className="text-gray-900">Base legal:</strong> Consentimiento explícito (RGPD Art. 6.1.a).
                            </p>
                            <p>
                              <strong className="text-gray-900">Transferencias internacionales:</strong> Algunos 
                              proveedores pueden transferir datos fuera del EEE con garantías adecuadas.
                            </p>
                            <div className="pt-2 border-t border-gray-200">
                              <p className="text-xs text-gray-500">
                                Ejemplos: <code className="bg-white px-1 py-0.5 rounded">_fbp</code>, 
                                <code className="bg-white px-1 py-0.5 rounded ml-1">IDE</code>, 
                                <code className="bg-white px-1 py-0.5 rounded ml-1">fr</code>
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Legal Links */}
                  <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-primary/5 border border-blue-200 rounded-xl">
                    <p className="text-sm text-gray-700 mb-3">
                      <strong>Sus derechos:</strong> Conforme al RGPD, tiene derecho a acceder, rectificar, 
                      suprimir, limitar el tratamiento, portabilidad de datos y oposición. Puede ejercer 
                      estos derechos contactando con nosotros.
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <a 
                        href="#" 
                        className="flex items-center gap-1 text-accent hover:underline font-semibold"
                        onClick={() => {
                          setShowPolicyCookies(true);
                          setShowPreferences(false);
                        }}
                      >
                        Política de Cookies
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a 
                        href="#" 
                        className="flex items-center gap-1 text-accent hover:underline font-semibold"
                        onClick={(e) => {
                          e.preventDefault();
                          setShowPolicyPrivacy(true);
                          setShowPreferences(false);
                        }}
                      >
                        Política de Privacidad
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a 
                        href="#" 
                        className="flex items-center gap-1 text-accent hover:underline font-semibold"
                        onClick={(e) => {
                          e.preventDefault();
                          setShowAvisoLegal(true);
                          setShowPreferences(false);
                        }}
                      >
                        Aviso Legal
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleRejectAll}
                      className="flex-1 px-6 py-3 bg-white border-2 border-gray-200 hover:border-red-300 hover:bg-red-50 text-gray-700 hover:text-red-700 rounded-xl font-semibold transition-all duration-300"
                    >
                      Rechazar todo
                    </button>
                    <button
                      onClick={handleAcceptNecessary}
                      className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-all duration-300"
                    >
                      Solo necesarias
                    </button>
                    <button
                      onClick={handleSavePreferences}
                      className="flex-1 px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg"
                    >
                      Guardar preferencias
                    </button>
                    <button
                      onClick={handleAcceptAll}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-accent to-orange-500 hover:from-accent/90 hover:to-orange-500/90 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-accent/20"
                    >
                      Aceptar todas
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Legal Modals */}
      <LegalModal
        isOpen={showPolicyCookies}
        onClose={() => setShowPolicyCookies(false)}
        title="Política de Cookies"
      >
        <PoliticaCookiesContent />
      </LegalModal>
      <LegalModal
        isOpen={showPolicyPrivacy}
        onClose={() => setShowPolicyPrivacy(false)}
        title="Política de Privacidad"
      >
        <PoliticaPrivacidadContent />
      </LegalModal>
      <LegalModal
        isOpen={showAvisoLegal}
        onClose={() => setShowAvisoLegal(false)}
        title="Aviso Legal"
      >
        <AvisoLegalContent />
      </LegalModal>
    </>
  );
}