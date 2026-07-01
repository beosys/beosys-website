import { Boxes, Users, Wrench, GraduationCap, Cpu, ShieldCheck, CalendarDays, Headset, Landmark, Briefcase, Building, GraduationCap as School, HeartHandshake, CheckCircle2, ArrowRight } from 'lucide-react';

interface CollaborationsProps {
  onNavigate: (section: string) => void;
}

const collaborationAreas = [
  { icon: Boxes, label: 'Refuerzo de suministros y logística' },
  { icon: Users, label: 'Servicios auxiliares y personal de apoyo' },
  { icon: Wrench, label: 'Mantenimiento y adecuación de espacios' },
  { icon: GraduationCap, label: 'Formación de equipos o usuarios' },
  { icon: Cpu, label: 'Digitalización y soporte tecnológico' },
  { icon: ShieldCheck, label: 'Gestión de seguros para la actividad' },
  { icon: CalendarDays, label: 'Organización de eventos y jornadas' },
  { icon: Headset, label: 'Atención telefónica y apoyo documental' },
];

const sectors = [
  { icon: Landmark, name: 'Administraciones públicas' },
  { icon: Briefcase, name: 'Empresas adjudicatarias' },
  { icon: Building, name: 'Empresas privadas' },
  { icon: HeartHandshake, name: 'Comunidades y entidades gestoras' },
  { icon: School, name: 'Centros educativos y formativos' },
  { icon: Users, name: 'Entidades culturales, deportivas y sociales' },
];

export function Collaborations({ onNavigate }: CollaborationsProps) {
  return (
    <section id="adjudicatarias" className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary border border-gray-200 rounded-full mb-6">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-primary font-semibold text-sm tracking-wide uppercase">
              Empresas adjudicatarias
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 tracking-tight text-primary">
            Reforzamos su capacidad de{' '}
            <span className="bg-gradient-to-r from-accent to-orange-500 bg-clip-text text-transparent">
              ejecución
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Las empresas adjudicatarias de contratos públicos necesitan colaboradores capaces de reforzar
            medios, coordinar suministros y externalizar tareas. BEOSYS actúa como proveedor colaborador para
            ejecutar mejor, con menos carga operativa y mayor flexibilidad.
          </p>
        </div>

        {/* Collaboration areas */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {collaborationAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="group bg-secondary/60 border border-gray-200 hover:border-accent/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1"
              >
                <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center mb-4 border border-gray-200 group-hover:bg-accent/10 group-hover:border-accent/20 transition-colors">
                  <Icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                </div>
                <span className="text-primary font-semibold text-sm leading-snug">{area.label}</span>
              </div>
            );
          })}
        </div>

        {/* Sectors */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary mb-8">Sectores que atendemos</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sectors.map((sector, index) => {
              const Icon = sector.icon;
              return (
                <div
                  key={index}
                  className="group flex items-center gap-4 bg-white border border-gray-200 hover:border-accent/50 rounded-2xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5"
                >
                  <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors group-hover:scale-110">
                    <Icon className="w-6 h-6 text-accent" strokeWidth={1.5} />
                  </div>
                  <span className="font-semibold text-primary group-hover:text-accent transition-colors text-sm">
                    {sector.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="relative bg-gradient-to-br from-primary via-primary to-primary/95 rounded-[2rem] overflow-hidden">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          <div className="relative grid lg:grid-cols-5 gap-10 p-10 lg:p-14 items-center">
            <div className="lg:col-span-3">
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-5">
                Apoyo operativo para empresas que trabajan con la administración
              </h3>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                Nos integramos como proveedor colaborador en la ejecución de contratos, aportando flexibilidad,
                coordinación y capacidad de respuesta en servicios puntuales, recurrentes o proyectos vinculados
                a contratos públicos.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {['Flexibilidad operativa', 'Coordinación de medios', 'Comunicación clara', 'Adaptación a cada encargo'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-white/90 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2 flex lg:justify-end">
              <button
                onClick={() => onNavigate('contacto')}
                className="group px-9 py-5 bg-accent hover:bg-accent/90 text-white rounded-2xl font-bold transition-all duration-300 flex items-center gap-3 shadow-2xl shadow-accent/20 hover:-translate-y-1"
              >
                <span>Estudiar una colaboración</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
