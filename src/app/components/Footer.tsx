import { Building2, Mail, MapPin, Phone, FileText } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { LegalModal } from './LegalModal';
import { AvisoLegalContent } from './legal/AvisoLegalContent';
import { PoliticaPrivacidadContent } from './legal/PoliticaPrivacidadContent';
import { PoliticaCookiesContent } from './legal/PoliticaCookiesContent';

interface FooterProps {
  onNavigate: (section: string) => void;
}

const navigation = [
  { name: 'Inicio', href: 'inicio' },
  { name: 'Quiénes somos', href: 'empresa' },
  { name: 'Soluciones', href: 'soluciones' },
  { name: 'Sector público', href: 'sector-publico' },
  { name: 'Seguros', href: 'seguros' },
  { name: 'Adjudicatarias', href: 'adjudicatarias' },
  { name: 'Contacto', href: 'contacto' }
];

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [legalModal, setLegalModal] = useState<{isOpen: boolean; type: 'aviso' | 'privacidad' | 'cookies' | null}>({
    isOpen: false,
    type: null
  });

  const openLegalModal = (type: 'aviso' | 'privacidad' | 'cookies') => {
    setLegalModal({ isOpen: true, type });
  };

  const closeLegalModal = () => {
    setLegalModal({ isOpen: false, type: null });
  };

  return (
    <footer className="relative bg-gradient-to-br from-primary via-primary to-primary/95 text-white overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <ImageWithFallback
                src="https://i.postimg.cc/06cGFNHJ/beosys-logo.png"
                alt="BEOSYS"
                className="h-12 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-white/70 mb-8 leading-relaxed text-lg max-w-md">
              Suministros estratégicos, servicios institucionales, seguros, tecnología, formación y
              mantenimiento bajo una misma visión de gestión para el sector público y empresarial.
            </p>
            <div className="flex items-center gap-3 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl w-fit">
              <Building2 className="w-5 h-5 text-accent" />
              <span className="font-semibold">Con sede en Ceuta</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => onNavigate(item.href)}
                    className="text-white/70 hover:text-accent transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 flex-shrink-0 text-accent mt-0.5" />
                <span>Paseo Alcalde Sánchez Prados, 18<br />51001 Ceuta, España</span>
              </li>
              <li>
                <a href="tel:+34635614171" className="flex items-center gap-3 text-white/70 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 flex-shrink-0 text-accent" />
                  <span>+34 635 614 171</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@beosys.es" className="flex items-center gap-3 text-white/70 hover:text-white transition-colors">
                  <Mail className="w-5 h-5 flex-shrink-0 text-accent" />
                  <span>info@beosys.es</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <FileText className="w-5 h-5 flex-shrink-0 text-accent mt-0.5" />
                <span>BEO Suministros y Servicios, S.L.<br />CIF B26805325</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">
              © {currentYear} BEOSYS. Todos los derechos reservados.
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <button
                onClick={() => openLegalModal('aviso')}
                className="text-white/60 hover:text-accent transition-colors"
              >
                Aviso Legal
              </button>
              <button
                onClick={() => openLegalModal('privacidad')}
                className="text-white/60 hover:text-accent transition-colors"
              >
                Política de Privacidad
              </button>
              <button
                onClick={() => openLegalModal('cookies')}
                className="text-white/60 hover:text-accent transition-colors"
              >
                Política de Cookies
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Modals */}
      {legalModal.type === 'aviso' && (
        <LegalModal
          isOpen={legalModal.isOpen}
          onClose={closeLegalModal}
          title="Aviso Legal"
        >
          <AvisoLegalContent />
        </LegalModal>
      )}
      
      {legalModal.type === 'privacidad' && (
        <LegalModal
          isOpen={legalModal.isOpen}
          onClose={closeLegalModal}
          title="Política de Privacidad"
        >
          <PoliticaPrivacidadContent />
        </LegalModal>
      )}
      
      {legalModal.type === 'cookies' && (
        <LegalModal
          isOpen={legalModal.isOpen}
          onClose={closeLegalModal}
          title="Política de Cookies"
        >
          <PoliticaCookiesContent />
        </LegalModal>
      )}
    </footer>
  );
}