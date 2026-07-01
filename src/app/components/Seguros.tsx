import { Briefcase, CalendarCheck, Home, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

interface SegurosProps {
  onNavigate: (section: string) => void;
}

const categories = [
  {
    icon: Briefcase,
    title: 'Empresas y contratistas',
    items: [
      'Responsabilidad civil general y profesional',
      'Multirriesgo para empresas, oficinas e instalaciones',
      'Seguros vinculados a servicios externalizados',
      'Flotas, vehículos y maquinaria',
      'Coberturas para personal y accidentes',
    ],
  },
  {
    icon: CalendarCheck,
    title: 'Contratos, actividades y eventos',
    items: [
      'RC para eventos, jornadas y actividades',
      'Accidentes para participantes y usuarios',
      'Instalaciones temporales y actividades puntuales',
      'Campañas, ferias, congresos y actos',
      'Riesgos exigibles en pliegos y contratos',
    ],
  },
  {
    icon: Home,
    title: 'Comunidades, entidades y particulares',
    items: [
      'Multirriesgo comunidades',
      'RC de inmuebles e instalaciones',
      'Locales, comercios y oficinas',
      'Seguros personales y patrimoniales',
      'Asesoramiento sobre coberturas necesarias',
    ],
  },
];

export function Seguros({ onNavigate }: SegurosProps) {
  return (
    <section id="seguros" className="relative py-20 lg:py-28 bg-secondary/40 overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full mb-6">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-primary font-semibold text-sm tracking-wide uppercase">
              Seguros y gestión de riesgos
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-5 tracking-tight text-primary">
            Protegemos su actividad,{' '}
            <span className="bg-gradient-to-r from-accent to-orange-500 bg-clip-text text-transparent">
              contratos e instalaciones
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Integramos la mediación e intermediación de seguros dentro de nuestra propuesta de gestión
            institucional. Analizamos necesidades, identificamos riesgos y orientamos hacia coberturas
            adecuadas, siempre dentro del marco normativo aplicable a la distribución de seguros privados.
          </p>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="group bg-white border border-gray-200 hover:border-accent/50 rounded-3xl p-8 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors duration-300 group-hover:scale-110">
                  <Icon className="w-7 h-7 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-5 group-hover:text-accent transition-colors">
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Banner */}
        <div className="relative bg-white border border-gray-200 rounded-[2rem] p-8 lg:p-10 overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex items-start gap-5 max-w-2xl">
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-7 h-7 text-accent" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary mb-2">
                  Un elemento estratégico, no un añadido
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Los seguros garantizan la continuidad de la actividad, cubren responsabilidades y protegen
                  instalaciones, personas, eventos y contratos. Le ayudamos a proteger su actividad con
                  soluciones aseguradoras adaptadas.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('contacto')}
              className="group flex-shrink-0 px-8 py-4 bg-gradient-to-r from-accent to-orange-500 hover:from-accent/90 hover:to-orange-500/90 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-accent/20 hover:-translate-y-0.5"
            >
              <span>Solicitar información</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
