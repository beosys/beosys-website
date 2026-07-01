import { Target, Handshake, ShieldCheck, Clock, MapPin, FileText, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const valueProps = [
  {
    icon: Handshake,
    title: 'Un único interlocutor',
    description: 'Gestionamos suministros, servicios, seguros, tecnología, formación y mantenimiento desde una sola estructura, evitando fragmentar necesidades entre múltiples proveedores.',
  },
  {
    icon: ShieldCheck,
    title: 'Enfoque institucional',
    description: 'Capacidad para actuar en entornos administrativos donde el cumplimiento, los plazos y la documentación son fundamentales.',
  },
  {
    icon: Clock,
    title: 'Respuesta flexible',
    description: 'Atendemos necesidades urgentes, recurrentes o vinculadas a proyectos concretos con planificación y seguimiento del servicio.',
  },
  {
    icon: MapPin,
    title: 'Cercanía territorial',
    description: 'Con sede en Ceuta, combinamos visión profesional y capacidad de adaptación, apoyando también a empresas contratistas.',
  },
];

const corporateData = [
  { label: 'Denominación', value: 'BEO Suministros y Servicios, S.L.' },
  { label: 'CIF', value: 'B26805325' },
  { label: 'Teléfono', value: '+34 635 614 171' },
  { label: 'Dirección', value: 'Paseo Alcalde Sánchez Prados, 18 · 51001 Ceuta' },
];

export function About() {
  return (
    <section id="empresa" className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header + image (fresh two-column) */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary border border-gray-200 rounded-full mb-6">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-primary font-semibold text-sm tracking-wide uppercase">
                Quiénes somos
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 tracking-tight text-primary">
              Un socio operativo, no{' '}
              <span className="bg-gradient-to-r from-accent to-orange-500 bg-clip-text text-transparent">
                un proveedor más
              </span>
            </h2>
            <div className="space-y-4">
              <p className="text-xl text-gray-700 leading-relaxed">
                BEOSYS es una empresa ceutí creada para ofrecer soluciones
                profesionales a organizaciones que necesitan un proveedor con visión global, capacidad de
                coordinación y enfoque institucional.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Nace con una vocación clara: ofrecer una gestión integral que permita resolver necesidades
                reales sin dispersión, con una interlocución única y una metodología basada en planificación,
                seguimiento y cumplimiento. Ordenamos necesidades complejas y las transformamos en soluciones
                ejecutables.
              </p>
            </div>
          </div>

          {/* Image with floating card */}
          <div className="relative">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/15 border border-gray-100">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=80"
                alt="Equipo de BEOSYS coordinando servicios"
                className="w-full h-[360px] lg:h-[440px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent"></div>
            </div>

            {/* Floating interlocutor card */}
            <div className="absolute -bottom-6 -left-4 sm:left-6 bg-white rounded-2xl px-5 py-4 shadow-xl border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Handshake className="w-6 h-6 text-accent" strokeWidth={1.75} />
              </div>
              <div>
                <div className="text-primary font-bold leading-tight">Interlocución única</div>
                <div className="text-gray-500 text-sm">Una sola estructura, todas tus necesidades</div>
              </div>
            </div>

            {/* Floating badge top-right */}
            <div className="hidden sm:flex absolute -top-5 right-4 items-center gap-2 px-4 py-2.5 bg-primary rounded-xl shadow-xl">
              <MapPin className="w-4 h-4 text-accent" />
              <span className="text-white font-semibold text-sm">Ceuta</span>
            </div>
          </div>
        </div>

        {/* Value props grid */}
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {valueProps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border border-gray-200 hover:border-accent/40 rounded-3xl p-8 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Corporate data + identity card */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Identity statement */}
          <div className="lg:col-span-3 relative bg-gradient-to-br from-primary via-primary to-primary/95 rounded-[2rem] p-10 lg:p-12 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-6">
                <Target className="w-4 h-4 text-accent" />
                <span className="text-white/90 font-semibold text-sm">Identidad corporativa</span>
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 leading-snug">
                Orientados a la gestión, al servicio y a la confianza
              </h3>
              <p className="text-white/75 text-lg leading-relaxed mb-8">
                Actuamos con seriedad, adaptabilidad y compromiso, cuidando tanto la prestación del servicio
                como la comunicación con el cliente. Combinamos capacidad operativa, visión institucional y
                atención personalizada.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  'Análisis de necesidades',
                  'Coordinación de medios',
                  'Prestación del servicio',
                  'Cobertura y seguimiento',
                ].map((phase, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-white/90 text-sm font-medium">{phase}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Corporate data */}
          <div className="lg:col-span-2 bg-secondary/60 border border-gray-200 rounded-[2rem] p-8 lg:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center border border-gray-200 shadow-sm">
                <FileText className="w-5 h-5 text-accent" strokeWidth={1.75} />
              </div>
              <h3 className="text-xl font-bold text-primary">Datos corporativos</h3>
            </div>
            <dl className="divide-y divide-gray-200">
              {corporateData.map((row, i) => (
                <div key={i} className="py-4">
                  <dt className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">
                    {row.label}
                  </dt>
                  <dd className="text-primary font-semibold leading-snug">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
