import { Search, ClipboardList, Network, PlayCircle, LineChart, CheckCircle2 } from 'lucide-react';

const methodology = [
  {
    icon: Search,
    step: '01',
    title: 'Escucha y diagnóstico',
    description: 'Analizamos la necesidad, el entorno de actuación, los plazos, las condiciones del servicio y los objetivos.',
  },
  {
    icon: ClipboardList,
    step: '02',
    title: 'Propuesta técnica y operativa',
    description: 'Diseñamos una solución adaptada, realista y coherente con los recursos, el presupuesto y las exigencias.',
  },
  {
    icon: Network,
    step: '03',
    title: 'Coordinación de medios',
    description: 'Organizamos proveedores, personal, materiales, tecnología, seguros y recursos para ejecutar con garantías.',
  },
  {
    icon: PlayCircle,
    step: '04',
    title: 'Ejecución controlada',
    description: 'Prestamos el servicio manteniendo comunicación, controlando incidencias y adaptándonos a lo que surja.',
  },
  {
    icon: LineChart,
    step: '05',
    title: 'Seguimiento y mejora',
    description: 'Revisamos el resultado, atendemos observaciones y proponemos mejoras para aumentar la eficacia.',
  },
];

const commitments = [
  'Cumplimiento de plazos y condiciones acordadas',
  'Comunicación clara con el cliente',
  'Planificación previa de cada servicio',
  'Seguimiento de incidencias',
  'Coordinación eficaz de medios y proveedores',
  'Adaptación a los procedimientos de cada entidad',
  'Orden documental y trazabilidad básica',
  'Compromiso con la mejora continua',
];

export function Projects() {
  return (
    <section id="metodologia" className="relative py-20 lg:py-28 bg-secondary/40 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full mb-6">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-primary font-semibold text-sm tracking-wide uppercase">
              Metodología y calidad
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-5 tracking-tight text-primary">
            No improvisamos:{' '}
            <span className="bg-gradient-to-r from-accent to-orange-500 bg-clip-text text-transparent">
              trabajamos con orden
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Para BEOSYS, la calidad no se limita al resultado final: comienza en la atención al cliente,
            continúa en la planificación y se consolida con una ejecución ordenada y un seguimiento responsable.
          </p>
        </div>

        {/* Methodology steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
          {methodology.map((phase, index) => {
            const Icon = phase.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border border-gray-200 hover:border-accent/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1"
              >
                <div className="text-3xl font-bold text-gray-100 group-hover:text-accent/15 transition-colors mb-3">
                  {phase.step}
                </div>
                <div className="w-11 h-11 bg-secondary rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                  <Icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-bold text-primary mb-2 group-hover:text-accent transition-colors leading-snug">
                  {phase.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{phase.description}</p>
              </div>
            );
          })}
        </div>

        {/* Commitments */}
        <div className="relative bg-gradient-to-br from-primary via-primary to-primary/95 rounded-[2rem] p-10 lg:p-14 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="relative grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2">
              <h3 className="text-3xl font-bold text-white mb-4">Compromisos corporativos</h3>
              <p className="text-white/75 text-lg leading-relaxed">
                Una imagen de empresa orientada al cumplimiento, especialmente relevante para
                administraciones y entidades públicas.
              </p>
            </div>
            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {commitments.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-white/90 leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
