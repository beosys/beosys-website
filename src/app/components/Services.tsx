import { Boxes, Building2, ShieldCheck, Cpu, Wrench, GraduationCap, CalendarDays, SprayCan, ClipboardList, Headset, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ServicesProps {
  onNavigate: (section: string) => void;
}

const pillars = [
  {
    icon: Boxes,
    title: 'Suministros',
    description: 'Materiales, productos y equipamiento coordinados al uso, plazo y presupuesto de cada cliente.',
    variant: 'accent',
  },
  {
    icon: Building2,
    title: 'Servicios institucionales',
    description: 'Personal, coordinación y apoyo operativo para el funcionamiento diario de centros e instalaciones.',
    variant: 'primary',
  },
  {
    icon: ShieldCheck,
    title: 'Seguros y riesgos',
    description: 'Mediación y coberturas para actividades, contratos, eventos, instalaciones y responsabilidades.',
    variant: 'accent',
  },
  {
    icon: Cpu,
    title: 'Tecnología y formación',
    description: 'Soluciones digitales y formación adaptada para modernizar procesos y mejorar capacidades.',
    variant: 'primary',
  },
];

const divisions = [
  {
    icon: Boxes,
    title: 'Suministros estratégicos',
    description: 'Coordinamos materiales, productos y equipamiento adecuados al uso, plazo y presupuesto del cliente.',
    items: ['Suministros para oficinas y centros', 'Material higiénico, sanitario o técnico', 'Pedidos recurrentes y logística'],
  },
  {
    icon: Building2,
    title: 'Servicios institucionales y auxiliares',
    description: 'Personal, coordinación y apoyo operativo para el funcionamiento diario de centros e instalaciones.',
    items: ['Control de accesos y conserjería', 'Información y atención a usuarios', 'Soporte en actividades y eventos'],
  },
  {
    icon: Wrench,
    title: 'Mantenimiento y adecuación',
    description: 'Conservamos, reparamos y mejoramos edificios, instalaciones y espacios de uso público o privado.',
    items: ['Mantenimiento preventivo y correctivo', 'Reformas y adecuaciones', 'Coordinación de oficios técnicos'],
  },
  {
    icon: Cpu,
    title: 'Tecnología y digital',
    description: 'Herramientas digitales, sistemas informáticos y soluciones tecnológicas adaptadas a cada entidad.',
    items: ['Software y soluciones digitales', 'Implantación de herramientas de gestión', 'Digitalización de procesos'],
  },
  {
    icon: GraduationCap,
    title: 'Formación y capacitación',
    description: 'Mejoramos las competencias de trabajadores, colectivos y equipos como herramienta de modernización.',
    items: ['Cursos presenciales, online o mixtos', 'Seminarios y jornadas técnicas', 'Contenidos a medida'],
  },
  {
    icon: CalendarDays,
    title: 'Eventos, campañas y comunicación',
    description: 'Organizamos actos institucionales, jornadas, ferias, congresos y campañas informativas.',
    items: ['Planificación y coordinación', 'Logística y control de asistentes', 'Comunicación y difusión'],
  },
  {
    icon: SprayCan,
    title: 'Higiene y salud ambiental',
    description: 'Seguridad higiénica de espacios, control de plagas y suministro de productos sanitarios.',
    items: ['Desinfección y control de plagas', 'Material sanitario e higiénico', 'Actuaciones preventivas'],
  },
  {
    icon: ClipboardList,
    title: 'Consultoría y gestión de proyectos',
    description: 'Planificación, organización, mejora de procesos y coordinación de recursos y proyectos.',
    items: ['Consultoría empresarial y estratégica', 'Gestión y coordinación de proyectos', 'Apoyo a empresas contratistas'],
  },
  {
    icon: Headset,
    title: 'Atención ciudadana y BPO',
    description: 'Externalización de procesos de atención, información, soporte telefónico y comunicaciones.',
    items: ['Call center y atención telefónica', 'Gestión de consultas e incidencias', 'Apoyo a campañas institucionales'],
  },
];

export function Services({ onNavigate }: ServicesProps) {
  return (
    <section id="soluciones" className="relative py-20 lg:py-28 bg-gradient-to-b from-white via-secondary/40 to-white overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Centered header (like mockup) */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="w-2 h-2 bg-accent rounded-full"></span>
            <span className="text-accent font-bold text-sm tracking-[0.2em] uppercase">
              Nuestras soluciones
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-5 tracking-tight text-primary">
            Soluciones{' '}
            <span className="bg-gradient-to-r from-accent to-orange-500 bg-clip-text text-transparent">
              integrales
            </span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Ofrecemos un enfoque 360° que agrupa toda nuestra actividad bajo una misma
            gestión, con interlocución única y metodología orientada al cumplimiento.
          </p>
        </div>

        {/* 4 pillar cards (mockup style) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const iconBg =
              pillar.variant === 'accent'
                ? 'bg-gradient-to-br from-accent to-orange-500'
                : 'bg-gradient-to-br from-primary to-primary/80';
            return (
              <button
                key={index}
                onClick={() => onNavigate('soluciones')}
                className="group text-left bg-white border border-gray-200 hover:border-accent/40 rounded-2xl p-7 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 flex flex-col"
              >
                <div className={`w-14 h-14 ${iconBg} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" strokeWidth={1.75} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{pillar.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">{pillar.description}</p>
                <ArrowRight className="w-6 h-6 text-accent group-hover:translate-x-1 transition-transform" />
              </button>
            );
          })}
        </div>

        {/* Divisions detail */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full mb-5">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-primary font-semibold text-sm tracking-wide uppercase">
              Divisiones de servicio
            </span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Nueve divisiones bajo una misma gestión
          </h3>
          <p className="text-lg text-gray-600 leading-relaxed">
            Cada división agrupa líneas de trabajo relacionadas con una finalidad común: apoyar la gestión
            operativa de administraciones, empresas y entidades.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {divisions.map((division, index) => {
            const Icon = division.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border border-gray-200 hover:border-accent/50 rounded-3xl p-7 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/5 hover:-translate-y-2"
              >
                <div className="absolute top-6 right-6 text-4xl font-bold text-gray-100 group-hover:text-accent/10 transition-colors leading-none">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="relative">
                  <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-all duration-300 group-hover:scale-110">
                    <Icon className="w-7 h-7 text-accent" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-3 group-hover:text-accent transition-colors duration-300 pr-8">
                    {division.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-5 text-sm">{division.description}</p>
                  <ul className="space-y-2">
                    {division.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="relative bg-gradient-to-r from-primary via-primary to-primary/95 rounded-[2rem] p-10 lg:p-12 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-5">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-white/90 font-semibold text-sm">Soluciones a medida</span>
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight">
                De la necesidad a la solución
              </h3>
              <p className="text-white/80 text-lg leading-relaxed mb-5">
                Analizamos la necesidad, organizamos los medios y ejecutamos el servicio con planificación,
                seriedad y seguimiento. Servicios puntuales, recurrentes o proyectos específicos.
              </p>
              <div className="flex flex-wrap gap-4">
                {['Análisis sin compromiso', 'Interlocución única', 'Seguimiento continuo'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-white/90 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <button
                onClick={() => onNavigate('contacto')}
                className="group px-10 py-5 bg-accent hover:bg-accent/90 text-white rounded-2xl font-bold transition-all duration-300 flex items-center gap-3 shadow-2xl shadow-accent/20 hover:shadow-accent/30 hover:-translate-y-1"
              >
                <span>Solicitar propuesta</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
