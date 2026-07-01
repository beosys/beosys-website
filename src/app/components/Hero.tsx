import { ArrowRight, ShieldCheck, MapPin, Handshake, Building2, Users, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  onNavigate: (section: string) => void;
}

const STATS = [
  { num: '9+', label: 'Divisiones', desc: 'Áreas operativas', icon: Building2 },
  { num: '360°', label: 'Gestión integral', desc: 'Suministro y servicio', icon: Users },
  { num: '1', label: 'Interlocutor', desc: 'Único para todo', icon: CheckCircle2 },
];

const TRUST = [
  { icon: ShieldCheck, title: 'Cumplimiento', desc: 'Enfoque institucional' },
  { icon: MapPin, title: 'Sede en Ceuta', desc: 'Vocación de servicio' },
  { icon: Handshake, title: 'Un solo socio', desc: 'Gestión sin dispersión' },
];

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative pt-28 lg:pt-32 pb-16 lg:pb-24 overflow-hidden bg-gradient-to-b from-white via-secondary/40 to-white"
    >
      {/* Soft decorative blobs */}
      <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 -right-32 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
              </span>
              <span className="text-primary/80 text-sm font-medium tracking-wide">
                Soluciones operativas · Sector público y empresarial
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-primary">
              Soluciones que
              <span className="block bg-gradient-to-r from-accent via-orange-500 to-accent bg-clip-text text-transparent animate-gradient">
                simplifican la gestión.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl">
              BEO Suministros y Servicios integra suministros estratégicos, servicios
              institucionales, seguros, tecnología, formación y mantenimiento en una
              propuesta ordenada para administraciones, empresas adjudicatarias y organizaciones.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate('contacto')}
                className="group px-8 py-4 bg-gradient-to-r from-accent to-orange-500 hover:from-accent/90 hover:to-orange-500/90 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5"
              >
                <span>Solicitar propuesta</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('soluciones')}
                className="px-8 py-4 bg-white hover:bg-secondary text-primary border border-gray-200 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
              >
                Ver soluciones
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {TRUST.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center border border-gray-200 shadow-sm flex-shrink-0">
                      <Icon className="w-5 h-5 text-accent" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="text-primary font-semibold text-sm leading-tight">{item.title}</div>
                      <div className="text-gray-500 text-xs">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Image + Floating Stats */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/20 border border-white/50">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
                  alt="Edificio institucional moderno"
                  className="w-full h-[420px] lg:h-[520px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent"></div>
              </div>

              {/* Floating stats card */}
              <div className="absolute -bottom-8 -left-4 sm:left-6 lg:-left-10 w-[85%] sm:w-72 bg-primary rounded-2xl p-5 shadow-2xl shadow-primary/30 border border-white/10">
                <div className="space-y-4">
                  {STATS.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} className="flex items-center gap-4">
                        <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center border border-white/15 flex-shrink-0">
                          <Icon className="w-5 h-5 text-accent" strokeWidth={1.75} />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-white leading-none">{item.num}</div>
                          <div className="text-white/90 text-sm font-semibold">{item.label}</div>
                          <div className="text-white/50 text-xs">{item.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Small accent badge top-right */}
              <div className="hidden sm:flex absolute -top-5 -right-3 items-center gap-2 px-4 py-2.5 bg-white rounded-xl shadow-xl border border-gray-100">
                <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <div className="text-primary font-bold text-sm leading-none">Cumplimiento</div>
                  <div className="text-gray-500 text-xs">y trazabilidad</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom pillars strip */}
        <div className="mt-20 lg:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            'Suministros estratégicos',
            'Servicios institucionales',
            'Seguros y gestión de riesgos',
            'Tecnología y formación',
          ].map((label, i) => (
            <div
              key={i}
              className="group flex items-center gap-3 px-5 py-4 bg-white border border-gray-200 rounded-2xl hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300"
            >
              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-primary font-semibold text-sm">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
