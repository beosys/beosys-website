export function PoliticaCookiesContent() {
  return (
    <>
      <div className="bg-accent/10 border-l-4 border-accent p-4 mb-6">
        <p className="text-foreground/90 leading-relaxed text-sm">
          <strong className="text-primary">BEOSYS SOLUCIONES TÉCNICAS Y TECNOLÓGICAS, S.L.</strong> utiliza 
          cookies y tecnologías similares en su sitio web <strong>www.beosys.es</strong> para mejorar su 
          experiencia de navegación. Esta política explica qué son las cookies, cómo las utilizamos y 
          cómo puede gestionarlas.
        </p>
      </div>
      
      <section>
        <h2 className="text-xl font-bold text-primary mb-3">1. ¿Qué son las Cookies?</h2>
        <p className="text-foreground/80 leading-relaxed mb-3 text-sm">
          Las cookies son pequeños archivos de texto que se almacenan en el dispositivo del usuario cuando 
          visita un sitio web. Permiten que el sitio recuerde sus acciones y preferencias durante un período 
          de tiempo. No pueden dañar su dispositivo ni contener virus.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-primary mb-3">2. Tipos de Cookies según su Finalidad</h2>
        
        <div className="space-y-4">
          <div className="bg-secondary/50 p-4 border-l-4 border-primary rounded">
            <h3 className="text-base font-bold text-primary mb-2">2.1. Cookies Técnicas (Necesarias)</h3>
            <p className="text-foreground/80 leading-relaxed mb-2 text-sm">
              Esenciales para el funcionamiento correcto del sitio web. Se configuran en respuesta a 
              acciones que equivalen a una solicitud de servicios.
            </p>
            <ul className="list-disc pl-6 space-y-1 text-foreground/80 text-sm">
              <li><strong>Finalidad:</strong> Permitir la navegación y funcionalidades básicas.</li>
              <li><strong>Duración:</strong> Sesión o persistentes.</li>
              <li><strong>Base legal:</strong> Interés legítimo del responsable.</li>
            </ul>
          </div>

          <div className="bg-secondary/50 p-4 border-l-4 border-accent rounded">
            <h3 className="text-base font-bold text-primary mb-2">2.2. Cookies de Preferencias</h3>
            <p className="text-foreground/80 leading-relaxed mb-2 text-sm">
              Recuerdan información que cambia la forma en que el sitio se comporta o se ve.
            </p>
            <ul className="list-disc pl-6 space-y-1 text-foreground/80 text-sm">
              <li><strong>Finalidad:</strong> Recordar configuraciones y preferencias del usuario.</li>
              <li><strong>Duración:</strong> Hasta 1 año.</li>
              <li><strong>Base legal:</strong> Consentimiento del usuario.</li>
            </ul>
          </div>

          <div className="bg-secondary/50 p-4 border-l-4 border-accent rounded">
            <h3 className="text-base font-bold text-primary mb-2">2.3. Cookies Analíticas</h3>
            <p className="text-foreground/80 leading-relaxed mb-2 text-sm">
              Permiten medir y mejorar el rendimiento del sitio web mediante análisis estadístico.
            </p>
            <ul className="list-disc pl-6 space-y-1 text-foreground/80 text-sm">
              <li><strong>Finalidad:</strong> Análisis estadístico del uso del sitio.</li>
              <li><strong>Duración:</strong> Variable (hasta 2 años).</li>
              <li><strong>Base legal:</strong> Consentimiento del usuario.</li>
              <li><strong>Ejemplos:</strong> Google Analytics.</li>
            </ul>
          </div>

          <div className="bg-secondary/50 p-4 border-l-4 border-accent rounded">
            <h3 className="text-base font-bold text-primary mb-2">2.4. Cookies de Publicidad</h3>
            <p className="text-foreground/80 leading-relaxed mb-2 text-sm">
              Utilizadas para mostrar publicidad personalizada basada en el comportamiento de navegación.
            </p>
            <ul className="list-disc pl-6 space-y-1 text-foreground/80 text-sm">
              <li><strong>Finalidad:</strong> Mostrar publicidad personalizada.</li>
              <li><strong>Duración:</strong> Variable (hasta 2 años).</li>
              <li><strong>Base legal:</strong> Consentimiento del usuario.</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-primary mb-3">3. Tipos de Cookies según su Titular</h2>
        <div className="space-y-3">
          <div className="bg-white border border-border p-4 rounded">
            <h3 className="font-semibold text-primary mb-2 text-sm">Cookies Propias</h3>
            <p className="text-foreground/80 text-sm">
              Enviadas desde equipos o dominios gestionados por BEOSYS.
            </p>
          </div>
          <div className="bg-white border border-border p-4 rounded">
            <h3 className="font-semibold text-primary mb-2 text-sm">Cookies de Terceros</h3>
            <p className="text-foreground/80 text-sm">
              Enviadas desde equipos gestionados por otras entidades (ej. Google Analytics).
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-primary mb-3">4. Cookies de Terceros Utilizadas</h2>
        
        <div className="space-y-3">
          <div className="bg-accent/5 border-l-4 border-accent p-4 rounded">
            <h3 className="font-semibold text-primary mb-2 text-sm">Google Analytics</h3>
            <p className="text-foreground/80 text-sm mb-2">
              Utilizamos Google Analytics para comprender cómo utiliza nuestro sitio y mejorar su experiencia.
            </p>
            <p className="text-foreground/80 text-sm">
              <strong>Más información:</strong> 
              <span className="text-accent ml-1">policies.google.com/technologies/cookies</span>
            </p>
          </div>

          <div className="bg-accent/5 border-l-4 border-accent p-4 rounded">
            <h3 className="font-semibold text-primary mb-2 text-sm">Redes Sociales</h3>
            <p className="text-foreground/80 text-sm">
              Si comparte contenido en redes sociales, estas plataformas pueden establecer cookies. 
              Consulte las políticas de privacidad de cada red social.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-primary mb-3">5. Cookies Utilizadas en Este Sitio</h2>
        <div className="overflow-x-auto">
          <table className="w-full border border-border text-sm">
            <thead className="bg-primary text-white">
              <tr>
                <th className="p-2 text-left text-xs">Cookie</th>
                <th className="p-2 text-left text-xs">Tipo</th>
                <th className="p-2 text-left text-xs">Titular</th>
                <th className="p-2 text-left text-xs">Duración</th>
                <th className="p-2 text-left text-xs">Descripción</th>
              </tr>
            </thead>
            <tbody className="text-foreground/80">
              <tr className="border-b border-border">
                <td className="p-2 text-xs">beosys_session</td>
                <td className="p-2 text-xs">Técnica</td>
                <td className="p-2 text-xs">Propia</td>
                <td className="p-2 text-xs">Sesión</td>
                <td className="p-2 text-xs">Identificación de sesión</td>
              </tr>
              <tr className="border-b border-border bg-secondary/50">
                <td className="p-2 text-xs">cookies_accepted</td>
                <td className="p-2 text-xs">Técnica</td>
                <td className="p-2 text-xs">Propia</td>
                <td className="p-2 text-xs">1 año</td>
                <td className="p-2 text-xs">Aceptación de cookies</td>
              </tr>
              <tr className="border-b border-border">
                <td className="p-2 text-xs">language_pref</td>
                <td className="p-2 text-xs">Preferencia</td>
                <td className="p-2 text-xs">Propia</td>
                <td className="p-2 text-xs">6 meses</td>
                <td className="p-2 text-xs">Idioma preferido</td>
              </tr>
              <tr className="border-b border-border bg-secondary/50">
                <td className="p-2 text-xs">_ga</td>
                <td className="p-2 text-xs">Analítica</td>
                <td className="p-2 text-xs">Google</td>
                <td className="p-2 text-xs">2 años</td>
                <td className="p-2 text-xs">GA - ID único de usuario</td>
              </tr>
              <tr className="border-b border-border">
                <td className="p-2 text-xs">_gid</td>
                <td className="p-2 text-xs">Analítica</td>
                <td className="p-2 text-xs">Google</td>
                <td className="p-2 text-xs">24 horas</td>
                <td className="p-2 text-xs">GA - ID de sesión</td>
              </tr>
              <tr className="bg-secondary/50">
                <td className="p-2 text-xs">_gat</td>
                <td className="p-2 text-xs">Analítica</td>
                <td className="p-2 text-xs">Google</td>
                <td className="p-2 text-xs">1 minuto</td>
                <td className="p-2 text-xs">GA - Limitar frecuencia</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-primary mb-3">6. ¿Cómo Gestionar las Cookies?</h2>
        <p className="text-foreground/80 leading-relaxed mb-3 text-sm">
          Puede gestionar las cookies mediante:
        </p>
        
        <div className="bg-accent/10 border-l-4 border-accent p-4 mb-3 rounded">
          <h3 className="font-semibold text-primary mb-2 text-sm">Panel de Configuración de Cookies</h3>
          <p className="text-foreground/80 text-sm">
            En su primera visita, puede aceptar o rechazar cookies no esenciales mediante el banner.
          </p>
        </div>

        <div className="bg-secondary/50 p-4 border border-border mb-3 rounded">
          <h3 className="font-semibold text-primary mb-2 text-sm">Configuración del Navegador</h3>
          <p className="text-foreground/80 text-sm mb-2">
            Puede configurar su navegador para rechazar cookies:
          </p>
          <ul className="list-disc pl-6 space-y-1 text-foreground/80 text-sm">
            <li><strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies</li>
            <li><strong>Firefox:</strong> Opciones → Privacidad y seguridad → Cookies</li>
            <li><strong>Safari:</strong> Preferencias → Privacidad → Cookies</li>
            <li><strong>Edge:</strong> Configuración → Privacidad → Cookies</li>
          </ul>
        </div>

        <p className="text-foreground/80 text-sm">
          <strong>Nota:</strong> Bloquear todas las cookies puede afectar a la funcionalidad del sitio.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-primary mb-3">7. Consentimiento</h2>
        <p className="text-foreground/80 leading-relaxed text-sm">
          Al aceptar el banner de cookies en su primera visita, consiente el uso de cookies según 
          esta política. Puede retirar su consentimiento en cualquier momento gestionando las cookies 
          desde su navegador.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-primary mb-3">8. Más Información</h2>
        <p className="text-foreground/80 leading-relaxed text-sm">
          Para más información sobre cookies y protección de datos, consulte nuestra Política de 
          Privacidad o contacte en: <strong className="text-accent">info@beosys.es</strong>
        </p>
      </section>

      <div className="mt-6 p-4 bg-secondary/50 border-l-4 border-accent rounded">
        <p className="text-sm text-foreground/70">
          <strong className="text-primary">Última actualización:</strong> Diciembre 2024
        </p>
      </div>
    </>
  );
}
