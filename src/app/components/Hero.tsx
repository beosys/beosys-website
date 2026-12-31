import { ArrowRight, ShieldCheck, MapPin, Handshake, Building2, Users, CheckCircle2, Star, Landmark, Cpu } from 'lucide-react';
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

const PILLS = [
  { icon: Landmark, label: 'Sector Público', accent: true },
  { icon: ShieldCheck, label: 'Seguros & Riesgos', accent: false },
  { icon: Cpu, label: 'Tecnología', accent: true },
  { icon: Building2, label: 'Institucional', accent: false },
];

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section id="inicio" className="relative bg-white overflow-hidden lg:min-h-[94vh] flex flex-col justify-center">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(10,37,64,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(10,37,64,0.035) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      {/* Ambient glow */}
      <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      {/* Full-bleed image on the right with organic curved edge (desktop) */}
      <div
        className="hidden lg:block absolute top-0 right-0 h-full w-[50%] z-0"
        style={{ clipPath: 'ellipse(100% 132% at 100% 50%)' }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
          alt="Edificio institucional moderno"
          className="w-full h-full object-cover"
        />
        {/* Subtle depth overlay only — clean curved edge, no foggy band */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 via-transparent to-transparent" />

        {/* Floating navy stats card */}
        <div className="absolute top-1/2 -translate-y-1/2 right-6 xl:right-12 w-[290px] bg-primary rounded-3xl p-6 shadow-2xl shadow-primary/50 border border-white/10">
          <div className="flex items-center gap-2 mb-5">
            <Star className="w-4 h-4 text-accent fill-accent" />
            <span className="text-white/70 text-xs font-semibold uppercase tracking-widest">Capacidad</span>
          </div>
          <div className="divide-y divide-white/10">
            {STATS.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="w-11 h-11 bg-accent/15 rounded-2xl flex items-center justify-center border border-white/10 flex-shrink-0">
                    <Icon className="w-5 h-5 text-accent" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-white leading-none mb-1">{item.num}</div>
                    <div className="text-white font-semibold text-xs leading-tight">{item.label}</div>
                    <div className="text-white/45 text-xs">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating achievement badge */}
        <div className="absolute bottom-16 left-[6%] bg-white rounded-2xl px-5 py-3.5 shadow-xl border border-gray-100 flex items-center gap-3">
          <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          </div>
          <div>
            <p className="text-primary font-bold text-sm leading-tight">Propuesta en 24h</p>
            <p className="text-gray-500 text-xs">Sin compromiso</p>
          </div>
        </div>
      </div>

      {/* Content — capped at 46% so it stays clearly left of the image */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 lg:pt-32 pb-16 lg:pb-24 w-full">
        <div className="lg:max-w-[46%] space-y-7">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
            <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
            </span>
            <span className="text-primary/80 text-sm font-semibold tracking-wide">
              Empresa de soluciones operativas · Ceuta
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-black leading-[1.02] tracking-tight" style={{ fontSize: 'clamp(2.75rem, 5.2vw, 4.5rem)' }}>
            <span className="text-primary block">Soluciones que</span>
            <span
              className="block animate-gradient"
              style={{
                background: 'linear-gradient(90deg, #FF6B35, #f97316, #FF6B35)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                backgroundSize: '200% auto',
                // El degradado solo pinta dentro de la caja: sin este margen se corta la «g»
                paddingBottom: '0.2em',
                marginBottom: '-0.2em',
              }}
            >
              simplifican la gestión.
            </span>
          </h1>

          {/* Paragraph */}
          <p className="text-gray-600 leading-relaxed max-w-lg" style={{ fontSize: 'clamp(1rem, 1.4vw, 1.15rem)' }}>
            Integramos suministros estratégicos, servicios institucionales, seguros, tecnología,
            formación y mantenimiento en una propuesta ordenada para administraciones públicas,
            empresas adjudicatarias y organizaciones.
          </p>

          {/* Pill tags */}
          <div className="flex flex-wrap gap-2">
            {PILLS.map((pill, i) => {
              const Icon = pill.icon;
              return (
                <span
                  key={i}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                    pill.accent
                      ? 'bg-accent/[0.08] border-accent/20 text-accent'
                      : 'bg-primary/[0.06] border-primary/10 text-primary'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                  {pill.label}
                </span>
              );
            })}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-1">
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5">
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

        {/* Mobile image + stats */}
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
                    <div className="text-3xl font-black text-white leading-none mb-1">{item.num}</div>
                    <div className="text-white font-semibold text-sm">{item.label}</div>
                    <div className="text-white/45 text-xs">{item.desc}</div>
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
