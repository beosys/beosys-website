import { Mail, MapPin, Phone, Send, Clock, FileText, CheckCircle2 } from 'lucide-react';
import { useState, FormEvent, ChangeEvent } from 'react';

const contactInfo = [
  {
    icon: Phone,
    label: 'Teléfono',
    value: '+34 635 614 171',
    sublabel: 'Lun a Vie · 9:00 - 18:00',
    href: 'tel:+34635614171',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@beosys.es',
    sublabel: 'Respuesta en 24h laborables',
    href: 'mailto:info@beosys.es',
  },
  {
    icon: MapPin,
    label: 'Dirección',
    value: 'Paseo Alcalde Sánchez Prados, 18',
    sublabel: '51001 Ceuta, España',
  },
  {
    icon: FileText,
    label: 'Datos fiscales',
    value: 'BEO Suministros y Servicios, S.L.',
    sublabel: 'CIF B26805325',
  },
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Gracias por su mensaje. Le contactaremos en breve.');
    setFormData({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
  };

  return (
    <section id="contacto" className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary border border-gray-200 rounded-full mb-6">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-primary font-semibold text-sm tracking-wide uppercase">Contacto</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-5 tracking-tight text-primary">
            Hablemos de su{' '}
            <span className="bg-gradient-to-r from-accent to-orange-500 bg-clip-text text-transparent">
              necesidad
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Analizamos la necesidad, organizamos los medios y ejecutamos con planificación y seguimiento.
            Cuéntenos su proyecto y le prepararemos una propuesta adaptada.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="text-2xl font-bold text-primary mb-5">Información de contacto</h3>

            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                const Wrapper = info.href ? 'a' : 'div';
                return (
                  <Wrapper
                    key={index}
                    {...(info.href ? { href: info.href } : {})}
                    className="group block bg-white border border-gray-200 hover:border-accent/50 rounded-3xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-accent/5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors group-hover:scale-110">
                        <Icon className="w-6 h-6 text-accent" strokeWidth={1.5} />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-500 mb-1 text-xs uppercase tracking-wide">
                          {info.label}
                        </div>
                        <div className="text-lg font-bold text-primary mb-1 leading-snug">{info.value}</div>
                        <div className="text-gray-600 text-sm">{info.sublabel}</div>
                      </div>
                    </div>
                  </Wrapper>
                );
              })}
            </div>

            <div className="p-5 bg-secondary/60 border border-gray-200 rounded-3xl">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <div className="font-bold text-primary mb-2 text-sm">Horario de atención</div>
                  <div className="text-gray-600 space-y-1 text-sm">
                    <div>Lunes a Viernes</div>
                    <div className="font-bold text-primary">09:00 - 18:00</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              {['Respuesta garantizada en 24h', 'Consulta inicial sin compromiso', 'Propuesta adaptada a su necesidad'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-gray-700 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="relative bg-white border border-gray-200 rounded-[2rem] p-8 lg:p-10 shadow-xl shadow-gray-200/50"
            >
              <div className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-primary mb-2.5 uppercase tracking-wide">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 bg-secondary border border-gray-200 rounded-2xl focus:outline-none focus:border-accent focus:bg-white transition-all text-primary"
                      placeholder="Su nombre"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-primary mb-2.5 uppercase tracking-wide">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 bg-secondary border border-gray-200 rounded-2xl focus:outline-none focus:border-accent focus:bg-white transition-all text-primary"
                      placeholder="correo@ejemplo.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-primary mb-2.5 uppercase tracking-wide">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 bg-secondary border border-gray-200 rounded-2xl focus:outline-none focus:border-accent focus:bg-white transition-all text-primary"
                      placeholder="+34 XXX XXX XXX"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-xs font-bold text-primary mb-2.5 uppercase tracking-wide">
                      Entidad / Empresa
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 bg-secondary border border-gray-200 rounded-2xl focus:outline-none focus:border-accent focus:bg-white transition-all text-primary"
                      placeholder="Administración u organización"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-bold text-primary mb-2.5 uppercase tracking-wide">
                    Asunto *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 bg-secondary border border-gray-200 rounded-2xl focus:outline-none focus:border-accent focus:bg-white transition-all text-primary"
                    placeholder="Suministros, servicios, seguros, formación..."
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-primary mb-2.5 uppercase tracking-wide">
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-5 py-3.5 bg-secondary border border-gray-200 rounded-2xl focus:outline-none focus:border-accent focus:bg-white transition-all resize-none text-primary"
                    placeholder="Detalle su necesidad o proyecto..."
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full md:w-auto px-10 py-4 bg-gradient-to-r from-accent to-orange-500 hover:from-accent/90 hover:to-orange-500/90 text-white rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-3 shadow-xl shadow-accent/20 hover:shadow-2xl hover:shadow-accent/30 hover:-translate-y-1"
                >
                  <span>Solicitar propuesta</span>
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
