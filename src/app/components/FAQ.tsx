import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    q: '¿BEOSYS trabaja con administraciones públicas?',
    a: 'Sí. La empresa está orientada a prestar soluciones a administraciones, organismos, entidades públicas, centros e instituciones que necesitan servicios, suministros, seguros o apoyo operativo.',
  },
  {
    q: '¿BEOSYS puede colaborar con empresas adjudicatarias?',
    a: 'Sí. BEOSYS puede actuar como proveedor colaborador para empresas que ejecutan contratos públicos y necesitan suministros, servicios auxiliares, mantenimiento, seguros, formación, tecnología o apoyo de gestión.',
  },
  {
    q: '¿La empresa ofrece seguros?',
    a: 'Sí. BEOSYS incorpora servicios de mediación, intermediación y comercialización de seguros, orientados a empresas, autónomos, comunidades, entidades, eventos, instalaciones y actividades profesionales, dentro del marco normativo aplicable.',
  },
  {
    q: '¿Se pueden contratar servicios puntuales?',
    a: 'Sí. BEOSYS puede atender necesidades puntuales, servicios recurrentes o proyectos específicos, adaptando la propuesta a cada cliente.',
  },
  {
    q: '¿Qué diferencia a BEOSYS de un proveedor tradicional?',
    a: 'BEOSYS no se limita a prestar un servicio aislado. Su enfoque consiste en analizar la necesidad, coordinar medios y ofrecer una solución integral, con una interlocución clara y una visión orientada al cumplimiento.',
  },
  {
    q: '¿Trabaja solo en Ceuta?',
    a: 'La empresa tiene sede en Ceuta y una clara vocación local, aunque puede estudiar proyectos y colaboraciones en otros ámbitos cuando las características del servicio lo permitan.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 lg:py-28 bg-secondary/40 overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full mb-6">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-primary font-semibold text-sm tracking-wide uppercase">
              Preguntas frecuentes
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-primary">
            Resolvemos sus{' '}
            <span className="bg-gradient-to-r from-accent to-orange-500 bg-clip-text text-transparent">
              dudas
            </span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div
                key={index}
                className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? 'border-accent/40 shadow-lg shadow-accent/5' : 'border-gray-200'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="text-lg font-semibold text-primary">{faq.q}</span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                      isOpen ? 'bg-accent text-white' : 'bg-secondary text-accent'
                    }`}
                  >
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
