import { ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function PoliticaCookies() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-primary text-white py-6 sticky top-0 z-50 shadow-lg">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <ImageWithFallback
              src="https://i.postimg.cc/06cGFNHJ/logo.png"
              alt="BEOSYS"
              className="h-10 w-auto brightness-0 invert"
            />
            <button
              onClick={() => window.close()}
              className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Cerrar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-primary mb-8">Política de Cookies</h1>
        
        <div className="bg-accent/10 border-l-4 border-accent p-6 mb-8">
          <p className="text-foreground/90 leading-relaxed">
            <strong className="text-primary">BEOSYS SOLUCIONES TÉCNICAS Y TECNOLÓGICAS, S.L.</strong> (en adelante BEOSYS), 
            con domicilio en Calle Ingenieros, 28, 51001 Ceuta, utiliza cookies y tecnologías similares en su sitio web 
            <strong> www.beosys.es</strong> para mejorar su experiencia de navegación. Esta política explica qué son las 
            cookies, cómo las utilizamos y cómo puede gestionarlas o deshabilitarlas.
          </p>
        </div>
        
        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. ¿Qué son las Cookies?</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Las cookies son pequeños archivos de texto que se almacenan en el dispositivo del usuario (ordenador, 
              tablet, smartphone, etc.) cuando visita un sitio web. Las cookies permiten que el sitio web recuerde 
              sus acciones y preferencias (como inicio de sesión, idioma, tamaño de fuente y otras preferencias de 
              visualización) durante un período de tiempo, por lo que no tiene que seguir reintroduciéndolas cada 
              vez que regrese al sitio o navegue de una página a otra.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              Las cookies son utilizadas para mejorar la funcionalidad del sitio web, analizar el tráfico y ofrecer 
              contenido personalizado. No pueden dañar su dispositivo ni contener virus.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. Tipos de Cookies según su Finalidad</h2>
            
            <div className="space-y-6">
              <div className="bg-secondary p-6 border-l-4 border-primary">
                <h3 className="text-xl font-bold text-primary mb-3">2.1. Cookies Técnicas (Necesarias)</h3>
                <p className="text-foreground/80 leading-relaxed mb-3">
                  Son esenciales para el funcionamiento correcto del sitio web y no pueden desactivarse en 
                  nuestros sistemas. Normalmente solo se configuran en respuesta a acciones realizadas por 
                  usted que equivalen a una solicitud de servicios, como establecer sus preferencias de 
                  privacidad, iniciar sesión o rellenar formularios.
                </p>
                <ul className="list-disc pl-6 space-y-1 text-foreground/80 text-sm">
                  <li><strong>Finalidad:</strong> Permitir la navegación a través del sitio web y el uso de 
                  sus funcionalidades básicas (acceso a áreas seguras, recordar elementos del carrito, etc.).</li>
                  <li><strong>Duración:</strong> Sesión (se eliminan al cerrar el navegador) o persistentes 
                  (permanecen durante un período determinado).</li>
                  <li><strong>Base legal:</strong> Interés legítimo del responsable (funcionamiento técnico 
                  del sitio web).</li>
                  <li><strong>Ejemplos:</strong> Cookies de sesión, de seguridad, de preferencias de idioma.</li>
                </ul>
              </div>

              <div className="bg-secondary p-6 border-l-4 border-accent">
                <h3 className="text-xl font-bold text-primary mb-3">2.2. Cookies de Preferencias o Personalización</h3>
                <p className="text-foreground/80 leading-relaxed mb-3">
                  Permiten recordar información que cambia la forma en que el sitio web se comporta o se ve, 
                  como su idioma preferido, la región en la que se encuentra, o el tamaño de fuente que ha 
                  seleccionado.
                </p>
                <ul className="list-disc pl-6 space-y-1 text-foreground/80 text-sm">
                  <li><strong>Finalidad:</strong> Recordar configuraciones y preferencias del usuario para 
                  mejorar su experiencia.</li>
                  <li><strong>Duración:</strong> Persistentes (hasta 1 año).</li>
                  <li><strong>Base legal:</strong> Consentimiento del usuario.</li>
                  <li><strong>Ejemplos:</strong> Idioma, región, preferencias de visualización.</li>
                </ul>
              </div>

              <div className="bg-secondary p-6 border-l-4 border-accent">
                <h3 className="text-xl font-bold text-primary mb-3">2.3. Cookies Analíticas o de Medición</h3>
                <p className="text-foreground/80 leading-relaxed mb-3">
                  Nos permiten contar visitas y fuentes de tráfico para poder medir y mejorar el rendimiento 
                  de nuestro sitio web. Nos ayudan a saber qué páginas son las más y las menos populares, y 
                  ver cómo los visitantes se mueven por el sitio. Toda la información que recogen estas cookies 
                  es agregada y, por lo tanto, anónima.
                </p>
                <ul className="list-disc pl-6 space-y-1 text-foreground/80 text-sm">
                  <li><strong>Finalidad:</strong> Análisis estadístico del uso del sitio web y medición de 
                  la efectividad.</li>
                  <li><strong>Duración:</strong> Variable (hasta 2 años).</li>
                  <li><strong>Base legal:</strong> Consentimiento del usuario.</li>
                  <li><strong>Ejemplos:</strong> Google Analytics, hotjar, otras herramientas de analítica web.</li>
                </ul>
              </div>

              <div className="bg-secondary p-6 border-l-4 border-accent">
                <h3 className="text-xl font-bold text-primary mb-3">2.4. Cookies de Publicidad o Marketing</h3>
                <p className="text-foreground/80 leading-relaxed mb-3">
                  Pueden ser establecidas a través de nuestro sitio por nuestros socios publicitarios. 
                  Pueden ser utilizadas por esas empresas para crear un perfil de sus intereses y mostrarle 
                  anuncios relevantes en otros sitios. No almacenan directamente información personal, pero 
                  se basan en la identificación única de su navegador y dispositivo de Internet.
                </p>
                <ul className="list-disc pl-6 space-y-1 text-foreground/80 text-sm">
                  <li><strong>Finalidad:</strong> Mostrar publicidad personalizada basada en el comportamiento 
                  de navegación.</li>
                  <li><strong>Duración:</strong> Variable (hasta 2 años).</li>
                  <li><strong>Base legal:</strong> Consentimiento del usuario.</li>
                  <li><strong>Ejemplos:</strong> Google Ads, Facebook Pixel, retargeting.</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. Tipos de Cookies según su Titular</h2>
            <div className="space-y-4">
              <div className="bg-white border border-border p-5">
                <h3 className="font-bold text-primary mb-2">Cookies Propias</h3>
                <p className="text-foreground/80 text-sm">
                  Son aquellas que se envían al dispositivo del usuario desde un equipo o dominio gestionado 
                  por BEOSYS y desde el que se presta el servicio solicitado por el usuario.
                </p>
              </div>
              <div className="bg-white border border-border p-5">
                <h3 className="font-bold text-primary mb-2">Cookies de Terceros</h3>
                <p className="text-foreground/80 text-sm">
                  Son aquellas que se envían al dispositivo del usuario desde un equipo o dominio que no es 
                  gestionado por BEOSYS, sino por otra entidad que trata los datos obtenidos a través de las 
                  cookies (por ejemplo, Google Analytics).
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Cookies de Terceros Utilizadas</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              En algunos casos especiales, utilizamos cookies proporcionadas por terceros de confianza. 
              Los siguientes servicios de terceros pueden establecer cookies a través de nuestro sitio:
            </p>
            
            <div className="space-y-4">
              <div className="bg-accent/5 border-l-4 border-accent p-5">
                <h3 className="font-bold text-primary mb-2">Google Analytics</h3>
                <p className="text-foreground/80 text-sm mb-2">
                  Utilizamos Google Analytics para comprender cómo utiliza nuestro sitio y formas de mejorar 
                  su experiencia. Estas cookies pueden rastrear aspectos como cuánto tiempo pasa en el sitio 
                  y las páginas que visita, para que podamos seguir produciendo contenido atractivo.
                </p>
                <p className="text-foreground/80 text-sm">
                  <strong>Más información:</strong> 
                  <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer" 
                  className="text-accent hover:underline ml-1">
                    Políticas de Google sobre cookies
                  </a>
                </p>
              </div>

              <div className="bg-accent/5 border-l-4 border-accent p-5">
                <h3 className="font-bold text-primary mb-2">Redes Sociales</h3>
                <p className="text-foreground/80 text-sm">
                  Si comparte contenido de nuestro sitio en redes sociales como LinkedIn, Facebook o Twitter, 
                  estas plataformas pueden establecer cookies en su dispositivo. BEOSYS no controla estas 
                  cookies, por lo que debe consultar las políticas de privacidad de cada red social.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">5. Cookies Utilizadas en Este Sitio Web</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              A continuación se detalla el listado de cookies utilizadas en www.beosys.es:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border border-border">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="p-3 text-left">Cookie</th>
                    <th className="p-3 text-left">Tipo</th>
                    <th className="p-3 text-left">Titular</th>
                    <th className="p-3 text-left">Duración</th>
                    <th className="p-3 text-left">Descripción</th>
                  </tr>
                </thead>
                <tbody className="text-foreground/80 text-sm">
                  <tr className="border-b border-border">
                    <td className="p-3">beosys_session</td>
                    <td className="p-3">Técnica</td>
                    <td className="p-3">Propia</td>
                    <td className="p-3">Sesión</td>
                    <td className="p-3">Identificación de sesión del usuario</td>
                  </tr>
                  <tr className="border-b border-border bg-secondary/50">
                    <td className="p-3">cookies_accepted</td>
                    <td className="p-3">Técnica</td>
                    <td className="p-3">Propia</td>
                    <td className="p-3">1 año</td>
                    <td className="p-3">Almacena la aceptación de la política de cookies</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3">language_pref</td>
                    <td className="p-3">Preferencia</td>
                    <td className="p-3">Propia</td>
                    <td className="p-3">6 meses</td>
                    <td className="p-3">Idioma preferido del usuario</td>
                  </tr>
                  <tr className="border-b border-border bg-secondary/50">
                    <td className="p-3">_ga</td>
                    <td className="p-3">Analítica</td>
                    <td className="p-3">Google</td>
                    <td className="p-3">2 años</td>
                    <td className="p-3">Google Analytics - Identificador único de usuario</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3">_gid</td>
                    <td className="p-3">Analítica</td>
                    <td className="p-3">Google</td>
                    <td className="p-3">24 horas</td>
                    <td className="p-3">Google Analytics - Identificador de sesión</td>
                  </tr>
                  <tr className="bg-secondary/50">
                    <td className="p-3">_gat</td>
                    <td className="p-3">Analítica</td>
                    <td className="p-3">Google</td>
                    <td className="p-3">1 minuto</td>
                    <td className="p-3">Google Analytics - Limitar frecuencia de solicitudes</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">6. ¿Cómo Gestionar y Desactivar las Cookies?</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Puede gestionar sus preferencias de cookies en cualquier momento a través del panel de 
              configuración de cookies disponible en nuestro sitio web (generalmente accesible desde un 
              banner al acceder por primera vez o desde el pie de página).
            </p>
            
            <div className="bg-accent/10 p-6 border-l-4 border-accent mb-4">
              <h3 className="text-lg font-bold text-primary mb-3">Configuración del Navegador</h3>
              <p className="text-foreground/80 mb-3 text-sm">
                Además, la mayoría de los navegadores web permiten controlar las cookies a través de su 
                configuración. A continuación le indicamos cómo acceder a la configuración de cookies en 
                los navegadores más utilizados:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground/80 text-sm">
                <li><strong>Google Chrome:</strong> Configuración → Privacidad y seguridad → Cookies y otros datos de sitios
                  <br /><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" 
                  className="text-accent hover:underline">Más información</a>
                </li>
                <li><strong>Mozilla Firefox:</strong> Opciones → Privacidad y seguridad → Cookies y datos del sitio
                  <br /><a href="https://support.mozilla.org/es/kb/cookies-informacion-que-los-sitios-web-guardan-en-" 
                  target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Más información</a>
                </li>
                <li><strong>Safari (macOS):</strong> Preferencias → Privacidad → Cookies y datos de sitios web
                  <br /><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" 
                  rel="noopener noreferrer" className="text-accent hover:underline">Más información</a>
                </li>
                <li><strong>Microsoft Edge:</strong> Configuración → Cookies y permisos del sitio → Cookies y datos del sitio
                  <br /><a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" 
                  target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Más información</a>
                </li>
                <li><strong>Safari (iOS):</strong> Ajustes → Safari → Bloquear cookies
                  <br /><a href="https://support.apple.com/es-es/HT201265" target="_blank" rel="noopener noreferrer" 
                  className="text-accent hover:underline">Más información</a>
                </li>
                <li><strong>Android:</strong> Configuración del navegador → Privacidad → Eliminar datos de navegación
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-5">
              <p className="text-foreground/90 text-sm">
                <strong className="text-yellow-700">⚠️ Nota importante:</strong> Tenga en cuenta que deshabilitar 
                las cookies puede afectar la funcionalidad de este sitio web y de muchos otros sitios que visite. 
                La desactivación de cookies puede impedir el correcto funcionamiento de ciertas áreas del sitio 
                web. Por lo tanto, se recomienda no deshabilitar las cookies técnicas y de funcionalidad.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">7. Herramientas de Terceros para el Control de Cookies</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Existen herramientas de terceros que permiten gestionar las cookies de múltiples sitios web:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80">
              <li><strong>Ghostery:</strong> <a href="https://www.ghostery.com" target="_blank" rel="noopener noreferrer" 
              className="text-accent hover:underline">www.ghostery.com</a></li>
              <li><strong>Your Online Choices:</strong> <a href="http://www.youronlinechoices.com/es/" 
              target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              www.youronlinechoices.com/es/</a></li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">8. Consentimiento</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Al utilizar nuestro sitio web por primera vez, se le mostrará un banner informativo sobre el uso 
              de cookies. Si continúa navegando después de recibir la información sobre cookies, o hace clic en 
              "Aceptar", entenderemos que acepta el uso de cookies conforme a esta Política de Cookies.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              Puede retirar su consentimiento en cualquier momento a través del panel de configuración de cookies 
              o de la configuración de su navegador. Si no está de acuerdo con el uso de cookies, debe configurar 
              su navegador adecuadamente o abstenerse de utilizar nuestro sitio web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">9. Información Adicional sobre Protección de Datos</h2>
            <p className="text-foreground/80 leading-relaxed">
              Para obtener más información sobre cómo tratamos sus datos personales, puede consultar nuestra 
              Política de Privacidad. Algunas cookies pueden recopilar datos personales (como su dirección IP), 
              por lo que el tratamiento de estos datos está sujeto a la normativa de protección de datos 
              (RGPD y LOPDGDD).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">10. Enlaces de Interés</h2>
            <p className="text-foreground/80 leading-relaxed mb-3">
              Para más información sobre el uso de cookies y la normativa aplicable, puede consultar:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80">
              <li><strong>Agencia Española de Protección de Datos (AEPD):</strong> 
                <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" 
                className="text-accent hover:underline ml-1">www.aepd.es</a>
              </li>
              <li><strong>Guía sobre el uso de cookies de la AEPD:</strong> 
                <a href="https://www.aepd.es/es/documento/guia-cookies.pdf" target="_blank" rel="noopener noreferrer" 
                className="text-accent hover:underline ml-1">Guía sobre cookies</a>
              </li>
              <li><strong>All About Cookies (información general):</strong> 
                <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer" 
                className="text-accent hover:underline ml-1">www.allaboutcookies.org</a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">11. Actualización de la Política de Cookies</h2>
            <p className="text-foreground/80 leading-relaxed">
              BEOSYS puede modificar esta Política de Cookies en función de exigencias legislativas, 
              reglamentarias, o con la finalidad de adaptar dicha política a las instrucciones dictadas 
              por la Agencia Española de Protección de Datos o a cambios en el uso de cookies en el sitio web. 
              Por ello, recomendamos a los usuarios que la revisen periódicamente. Cuando se produzcan cambios 
              significativos, se notificará a los usuarios mediante un aviso informativo en el sitio web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">12. Contacto</h2>
            <p className="text-foreground/80 leading-relaxed mb-3">
              Si tiene cualquier duda sobre esta Política de Cookies o desea obtener más información sobre 
              las cookies que utilizamos, puede ponerse en contacto con nosotros en:
            </p>
            <div className="bg-secondary p-6 border border-border">
              <p className="font-semibold text-primary mb-3">BEOSYS SOLUCIONES TÉCNICAS Y TECNOLÓGICAS, S.L.</p>
              <ul className="space-y-2 text-foreground/80 text-sm">
                <li><strong>Dirección:</strong> Calle Ingenieros, 28, 51001 Ceuta, España</li>
                <li><strong>Correo electrónico:</strong> info@beosys.es</li>
                <li><strong>Protección de datos:</strong> protecciondatos@beosys.es</li>
                <li><strong>Teléfono:</strong> +34 956 51 23 45</li>
              </ul>
            </div>
          </section>
        </div>

        <div className="mt-12 p-6 bg-secondary border-l-4 border-accent">
          <p className="text-sm text-foreground/70">
            <strong className="text-primary">Última actualización:</strong> Diciembre 2024
          </p>
          <p className="text-sm text-foreground/70 mt-2">
            Esta Política de Cookies complementa nuestra Política de Privacidad y Aviso Legal.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white py-8 mt-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-white/70 text-sm">
            © {new Date().getFullYear()} BEOSYS SOLUCIONES TÉCNICAS Y TECNOLÓGICAS, S.L. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
