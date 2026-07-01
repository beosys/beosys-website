import { Cookie } from 'lucide-react';
import { CookieManager } from '../utils/cookieManager';

interface CookieSettingsButtonProps {
  onClick?: () => void;
}

export function CookieSettingsButton({ onClick }: CookieSettingsButtonProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      // Revocar consentimiento para mostrar el banner nuevamente
      CookieManager.revokeConsent();
      window.location.reload();
    }
  };

  // No mostrar el botón si no hay consentimiento guardado
  const hasConsent = CookieManager.getPreferences() !== null;
  
  if (!hasConsent) return null;

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 left-6 z-40 group"
      aria-label="Configuración de cookies"
      title="Configurar cookies"
    >
      <div className="relative">
        {/* Pulse animation */}
        <div className="absolute inset-0 bg-accent/30 rounded-full animate-ping"></div>
        
        {/* Button */}
        <div className="relative w-14 h-14 bg-gradient-to-br from-accent to-orange-500 hover:from-accent/90 hover:to-orange-500/90 rounded-full shadow-xl shadow-accent/30 flex items-center justify-center transition-all duration-300 hover:scale-110 border-2 border-white">
          <Cookie className="w-6 h-6 text-white" strokeWidth={2} />
        </div>
        
        {/* Tooltip */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className="bg-gray-900 text-white text-xs font-semibold px-3 py-2 rounded-lg whitespace-nowrap shadow-xl">
            Configurar cookies
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
              <div className="border-4 border-transparent border-t-gray-900"></div>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
