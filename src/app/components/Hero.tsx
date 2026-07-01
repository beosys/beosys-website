import { ArrowRight, ShieldCheck, MapPin, Handshake, Building2, Users, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  onNavigate: (section: string) => void;
}

const STATS = [
  { num: '9+', label: 'Divisiones', desc: 'Áreas de servicio', icon: Building2 },
  { num: '6+', label: 'Sectores', desc: 'Administración y empresa', icon: Users },
  { num: '100%', label: 'Cumplimiento', desc: 'Enfoque institucional', icon: CheckCircle2 },
];

const TRUST = [
  { icon: ShieldCheck, title: 'Cumplimiento', desc: 'Enfoque institucional' },
  { icon: MapPin, title: 'Sede en Ceuta', desc: 'Vocación de servicio' },
  { icon: Handshake, title: 'Un solo socio', desc: 'Gestión sin dispersión' },
];

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section id="inicio" className="relative bg-white overflow-hidden">
      {/* Full-bleed image on the right with organic curved edge (desktop) */}
      <div
        className="hidden lg:block absolute top-0 right-0 h-full w-[55%] z-0"
        style={{ clipPath: 'ellipse(100% 135% at 100% 50%)' }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
          alt="Edificio institucional moderno"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/25 via-transparent to-transparent"></div>

        {/* Floating navy stats card */}
        <div className="absolute top-1/2 -translate-y-1/2 right-6 xl:right-10 w-[300px] bg-primary rounded-3xl p-6 shadow-2xl shadow-primary/40 border border-white/10">
          <div className="divide-y divide-white/10">
            {STATS.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="w-12 h-12 bg-accent/15 rounded-2xl flex items-center justify-center border border-white/10 flex-shrink-0">
                    <Icon className="w-6 h-6 text-accent" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white leading-none mb-1">{item.num}</div>
                    <div className="text-white font-semibold text-sm leading-tight">{item.label}</div>
                    <div className="text-white/55 text-xs">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 lg:pt-36 pb-16 lg:pb-28">
        <div className="lg:max-w-[52%] space-y-7">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
            </span>
            <span className="text-primary/80 text-sm font-medium tracking-wide">
              Empresa de soluciones operativas · Ceuta
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight">
            <span className="text-primary">Soluciones que</span>
            <span className="block bg-gradient-to-r from-accent via-orange-500 to-accent bg-clip-text text-transparent animate-gradient">
              simplifican la gestión.
            </span>
          </h1>

          {/* Paragraph */}
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl">
            Integramos suministros estratégicos, servicios institucionales, seguros,
            tecnología, formación y mantenimiento en una propuesta ordenada para
            administraciones públicas, empresas adjudicatarias y organizaciones.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onNavigate('contacto')}
              className="group px-8 py-4 bg-gradient-to-r from-accent to-orange-500 hover:from-accent/90 hover:to-orange-500/90 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5"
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

          {/* Trust indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6">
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

        {/* Mobile image + stats (below content, no curve) */}
        <div className="lg:hidden mt-12 relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl shadow-primary/20">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"
              alt="Edificio institucional moderno"
              className="w-full h-72 object-cover"
            />
          </div>
          <div className="mt-6 bg-primary rounded-3xl p-6 divide-y divide-white/10">
            {STATS.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="w-12 h-12 bg-accent/15 rounded-2xl flex items-center justify-center border border-white/10 flex-shrink-0">
                    <Icon className="w-6 h-6 text-accent" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white leading-none mb-1">{item.num}</div>
                    <div className="text-white font-semibold text-sm">{item.label}</div>
                    <div className="text-white/55 text-xs">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
