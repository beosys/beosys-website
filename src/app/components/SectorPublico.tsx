import { Landmark, GraduationCap, HeartPulse, Users2, Building, Boxes, Wrench, Cpu, ShieldCheck, Headset, CheckCircle2, ArrowRight } from 'lucide-react';

interface SectorPublicoProps {
  onNavigate: (section: string) => void;
}

const targets = [
  { icon: Landmark, label: 'Administraciones locales, autonómicas y estatales' },
  { icon: Building, label: 'Organismos oficiales y sociedades públicas' },
  { icon: GraduationCap, label: 'Centros educativos, culturales y deportivos' },
  { icon: HeartPulse, label: 'Centros asistenciales y entidades sociales' },
  { icon: Users2, label: 'Entidades colaboradoras de programas públicos' },
  { icon: Building, label: 'Fundaciones, asociaciones y organizaciones' },
];

const needs = [
  { icon: Boxes, label: 'Suministro de materiales y equipamiento' },
  { icon: Headset, label: 'Servicios auxiliares y atención al usuario' },
  { icon: Wrench, label: 'Mantenimiento y adecuación de instalaciones' },
  { icon: GraduationCap, label: 'Formación y programas de mejora profesional' },
  { icon: Cpu, label: 'Tecnología, digitalización y gestión' },
  { icon: ShieldCheck, label: 'Seguros para actividades y responsabilidad civil' },
];

export function SectorPublico({ onNavigate }: SectorPublicoProps) {
  return (
    <section id="sector-publico" className="relative py-20 lg:py-28 bg-secondary/40 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full mb-6">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-primary font-semibold text-sm tracking-wide uppercase">
              Sector público
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 tracking-tight text-primary">
            Un proveedor orientado al{' '}
            <span className="bg-gradient-to-r from-accent to-orange-500 bg-clip-text text-transparent">
              cumplimiento
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            El sector público requiere proveedores que comprendan la importancia de la planificación, la
            transparencia, los plazos y la documentación. Orientamos nuestra actividad a ese marco, con
            soluciones adaptadas a administraciones, organismos, centros y entidades colaboradoras.
          </p>
        </div>

        {/* Two columns */}
        <div className="grid lg:grid-cols-2 gap-6 mb-10">
          {/* Targets */}
          <div className="bg-white border border-gray-200 rounded-[2rem] p-8 lg:p-10">
            <h3 className="text-2xl font-bold text-primary mb-6">A quién nos dirigimos</h3>
            <div className="space-y-3">
              {targets.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="group flex items-center gap-4 p-3 rounded-xl hover:bg-secondary transition-colors">
                    <div className="w-11 h-11 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors">
                      <Icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                    </div>
                    <span className="text-gray-700 font-medium text-sm">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Needs */}
          <div className="bg-white border border-gray-200 rounded-[2rem] p-8 lg:p-10">
            <h3 className="text-2xl font-bold text-primary mb-6">Necesidades que cubrimos</h3>
            <div className="space-y-3">
              {needs.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="group flex items-center gap-4 p-3 rounded-xl hover:bg-secondary transition-colors">
                    <div className="w-11 h-11 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors">
                      <Icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                    </div>
                    <span className="text-gray-700 font-medium text-sm">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Message banner */}
        <div className="relative bg-gradient-to-r from-primary via-primary to-primary/95 rounded-[2rem] p-8 lg:p-12 overflow-hidden">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Preparados para el sector público con seriedad y capacidad de gestión
              </h3>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {['Cumplir plazos', 'Justificar actuaciones', 'Comunicación clara', 'Ejecución responsable'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span className="text-white/90 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={() => onNavigate('contacto')}
              className="group flex-shrink-0 px-8 py-4 bg-accent hover:bg-accent/90 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-accent/20 hover:-translate-y-0.5"
            >
              <span>Hablar con el equipo</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
