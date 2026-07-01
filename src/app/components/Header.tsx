import { Menu, X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeaderProps {
  onNavigate: (section: string) => void;
}

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'empresa', label: 'Empresa' },
  { id: 'soluciones', label: 'Soluciones' },
  { id: 'sector-publico', label: 'Sector Público' },
  { id: 'seguros', label: 'Seguros' },
  { id: 'adjudicatarias', label: 'Adjudicatarias' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (section: string) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled
        ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-primary/5 border-b border-gray-200/60'
        : 'bg-white/70 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('inicio')}
            className="flex items-center gap-3 group z-50"
            aria-label="BEOSYS inicio"
          >
            <ImageWithFallback
              src="https://i.postimg.cc/06cGFNHJ/beosys-logo.png"
              alt="BEO Suministros y Servicios"
              className="h-9 sm:h-11 w-auto transition-all duration-300"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="px-3.5 py-2 rounded-lg font-medium text-sm text-gray-700 hover:text-primary hover:bg-primary/5 transition-all duration-300"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleNavClick('contacto')}
              className="group px-6 py-2.5 bg-gradient-to-r from-accent to-orange-500 hover:from-accent/90 hover:to-orange-500/90 text-white rounded-xl font-semibold text-sm transition-all duration-300 shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 flex items-center gap-2"
            >
              <span>Contacto</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden z-50 w-10 h-10 flex items-center justify-center rounded-lg transition-colors"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-primary" />
            ) : (
              <Menu className="w-6 h-6 text-primary" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-20 right-0 bottom-0 w-full max-w-sm bg-white shadow-2xl z-40 lg:hidden overflow-y-auto">
            <nav className="flex flex-col p-6 space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="w-full text-left px-4 py-3 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl font-medium transition-all duration-300"
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 border-t border-gray-200 mt-4">
                <button
                  onClick={() => handleNavClick('contacto')}
                  className="w-full px-6 py-3 bg-gradient-to-r from-accent to-orange-500 text-white rounded-xl font-semibold shadow-lg shadow-accent/20 flex items-center justify-center gap-2"
                >
                  <span>Solicitar propuesta</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
