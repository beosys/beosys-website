import { ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function PoliticaPrivacidad() {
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
        <h1 className="text-4xl font-bold text-primary mb-8">Política de Privacidad</h1>
        
        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. Responsable del Tratamiento</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              En cumplimiento del Reglamento General de Protección de Datos (RGPD UE 2016/679) y la 
              Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de 
              los derechos digitales (LOPDGDD), se informa:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80">
              <li><strong>Responsable:</strong> BEOSYS SOLUCIONES TÉCNICAS Y TECNOLÓGICAS, S.L.</li>
              <li><strong>CIF:</strong> B51234567</li>
              <li><strong>Domicilio:</strong> Calle Ingenieros, 28, 51001 Ceuta, España</li>
              <li><strong>Correo electrónico:</strong> info@beosys.es</li>
              <li><strong>Correo electrónico protección de datos:</strong> protecciondatos@beosys.es</li>
              <li><strong>Teléfono:</strong> +34 956 51 23 45</li>
              <li><strong>Delegado de Protección de Datos:</strong> dpd@beosys.es</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. Finalidad del Tratamiento</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Los datos personales que nos facilite a través del formulario de contacto o por cualquier 
              otro medio serán tratados con las siguientes finalidades:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-foreground/80">
              <li><strong>Consultas y contacto:</strong> Gestionar y responder a las consultas, solicitudes 
              de información o propuestas que nos remita a través del formulario de contacto o por correo 
              electrónico.</li>
              <li><strong>Gestión comercial:</strong> Tramitación de presupuestos, ofertas comerciales y 
              propuestas técnicas relacionadas con nuestros servicios.</li>
              <li><strong>Relaciones contractuales:</strong> En caso de formalizar una relación contractual, 
              gestionar la prestación de servicios contratados, facturación, pagos y seguimiento de proyectos.</li>
              <li><strong>Información comercial:</strong> Envío de comunicaciones sobre nuestros servicios, 
              proyectos, novedades y ofertas, siempre que haya otorgado su consentimiento expreso para ello.</li>
              <li><strong>Cumplimiento legal:</strong> Dar cumplimiento a las obligaciones legales que nos 
              sean de aplicación (fiscales, contables, laborales, etc.).</li>
              <li><strong>Mejora de servicios:</strong> Análisis estadístico y mejora de la calidad de 
              nuestros servicios.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. Legitimación</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              La base legal para el tratamiento de sus datos personales varía según la finalidad:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-foreground/80">
              <li><strong>Consentimiento del interesado (Art. 6.1.a RGPD):</strong> Al utilizar el formulario 
              de contacto, suscribirse a nuestra newsletter o solicitar información, usted consiente expresamente 
              el tratamiento de sus datos para las finalidades indicadas.</li>
              <li><strong>Ejecución de un contrato (Art. 6.1.b RGPD):</strong> Cuando sea necesario para la 
              prestación de los servicios solicitados o la ejecución de un contrato en el que usted sea parte.</li>
              <li><strong>Interés legítimo (Art. 6.1.f RGPD):</strong> Para el envío de comunicaciones 
              comerciales sobre servicios similares a los que haya mostrado interés, siempre que no se haya 
              opuesto a dicho tratamiento.</li>
              <li><strong>Cumplimiento de obligación legal (Art. 6.1.c RGPD):</strong> Cuando exista una 
              obligación legal que nos obligue al tratamiento de sus datos (contabilidad, facturación, etc.).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Datos Recopilados</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Dependiendo del servicio o formulario utilizado, podemos recopilar las siguientes categorías 
              de datos personales:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80">
              <li><strong>Datos identificativos:</strong> Nombre, apellidos, DNI/NIE, CIF (en caso de empresas)</li>
              <li><strong>Datos de contacto:</strong> Dirección postal, correo electrónico, teléfono</li>
              <li><strong>Datos profesionales:</strong> Empresa, cargo, sector de actividad</li>
              <li><strong>Datos de navegación:</strong> Dirección IP, tipo de navegador, idioma, fecha y hora de acceso</li>
              <li><strong>Datos del proyecto:</strong> Información técnica sobre la consulta o proyecto solicitado</li>
            </ul>
            <p className="text-foreground/80 leading-relaxed mt-4">
              <strong>Importante:</strong> No recogemos ni tratamos categorías especiales de datos personales 
              (datos sensibles) definidos en el Art. 9 del RGPD, salvo que sea estrictamente necesario y con 
              su consentimiento explícito.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">5. Conservación de Datos</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Los datos personales proporcionados se conservarán:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80">
              <li><strong>Consultas y contacto:</strong> Durante el tiempo necesario para responder a su 
              consulta y, posteriormente, durante el plazo de prescripción de posibles responsabilidades 
              (generalmente 5 años).</li>
              <li><strong>Relaciones contractuales:</strong> Durante la vigencia de la relación contractual 
              y posteriormente durante los plazos legales de conservación (mínimo 6 años según el Código de 
              Comercio para efectos fiscales y contables).</li>
              <li><strong>Marketing:</strong> Hasta que retire su consentimiento o solicite la baja de las 
              comunicaciones comerciales.</li>
            </ul>
            <p className="text-foreground/80 leading-relaxed mt-4">
              Una vez cumplida la finalidad del tratamiento y transcurridos los plazos legales, los datos 
              serán bloqueados durante el tiempo que puedan derivarse responsabilidades y posteriormente 
              eliminados de forma segura.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">6. Destinatarios de los Datos</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Sus datos personales no serán cedidos a terceros, salvo obligación legal o en los siguientes casos:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-foreground/80">
              <li><strong>Administraciones públicas:</strong> Agencia Tributaria, Seguridad Social, Juzgados 
              y Tribunales, y otras administraciones cuando sea legalmente obligatorio.</li>
              <li><strong>Proveedores de servicios (Encargados del Tratamiento):</strong>
                <ul className="list-circle pl-6 mt-2 space-y-1">
                  <li>Servicios de hosting y alojamiento web</li>
                  <li>Plataformas de email marketing (si suscrito)</li>
                  <li>Servicios de análisis web (Google Analytics u otros)</li>
                  <li>Gestorías y asesorías fiscales/contables</li>
                  <li>Servicios de mensajería y paquetería</li>
                </ul>
                <p className="mt-2 text-sm">Todos estos proveedores actúan bajo nuestras instrucciones y están 
                obligados contractualmente al deber de confidencialidad y seguridad.</p>
              </li>
              <li><strong>Colaboradores en proyectos:</strong> En caso de que su proyecto requiera la colaboración 
              de otras empresas (UTEs, subcontratistas especializados), sus datos podrán ser compartidos únicamente 
              en la medida necesaria para la ejecución del proyecto, previa información y consentimiento.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">7. Transferencias Internacionales</h2>
            <p className="text-foreground/80 leading-relaxed">
              En caso de que sea necesario realizar transferencias internacionales de datos (fuera del Espacio 
              Económico Europeo), BEOSYS garantiza que dichas transferencias se realizarán con las garantías 
              adecuadas previstas en el RGPD (decisiones de adecuación de la Comisión Europea, cláusulas 
              contractuales tipo, normas corporativas vinculantes, etc.).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">8. Derechos del Usuario</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Como titular de los datos, usted tiene derecho a ejercer los siguientes derechos:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-foreground/80">
              <li><strong>Derecho de acceso:</strong> Conocer qué datos personales estamos tratando, las 
              finalidades del tratamiento, los destinatarios y el plazo de conservación.</li>
              <li><strong>Derecho de rectificación:</strong> Solicitar la corrección de datos inexactos o 
              incompletos.</li>
              <li><strong>Derecho de supresión ("derecho al olvido"):</strong> Solicitar la eliminación de 
              sus datos cuando ya no sean necesarios, haya retirado el consentimiento o se hayan tratado 
              ilícitamente.</li>
              <li><strong>Derecho de limitación del tratamiento:</strong> Solicitar la limitación del 
              tratamiento de sus datos en determinadas circunstancias.</li>
              <li><strong>Derecho de oposición:</strong> Oponerse al tratamiento de sus datos personales, 
              especialmente para finalidades de marketing directo.</li>
              <li><strong>Derecho de portabilidad:</strong> Recibir sus datos personales en un formato 
              estructurado, de uso común y lectura mecánica, y transmitirlos a otro responsable.</li>
              <li><strong>Derecho a no ser objeto de decisiones automatizadas:</strong> No ser objeto de 
              decisiones basadas únicamente en el tratamiento automatizado, incluido el perfilado.</li>
              <li><strong>Derecho a retirar el consentimiento:</strong> Retirar el consentimiento otorgado 
              en cualquier momento, sin que ello afecte a la licitud del tratamiento previo.</li>
            </ul>
            
            <div className="bg-accent/10 border-l-4 border-accent p-6 mt-6">
              <h3 className="font-bold text-primary mb-3">¿Cómo ejercer sus derechos?</h3>
              <p className="text-foreground/80 leading-relaxed mb-2">
                Para ejercer cualquiera de estos derechos, puede dirigirse a BEOSYS mediante:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-foreground/80 text-sm">
                <li><strong>Correo electrónico:</strong> protecciondatos@beosys.es</li>
                <li><strong>Correo postal:</strong> BEOSYS - Calle Ingenieros, 28, 51001 Ceuta</li>
              </ul>
              <p className="text-foreground/80 leading-relaxed mt-3 text-sm">
                Deberá adjuntar copia de su DNI o documento identificativo equivalente. Responderemos a 
                su solicitud en el plazo máximo de un mes desde la recepción de la misma.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">9. Reclamaciones</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Si considera que el tratamiento de sus datos personales vulnera la normativa de protección 
              de datos, tiene derecho a presentar una reclamación ante la autoridad de control competente:
            </p>
            <div className="bg-secondary p-6 border border-border">
              <p className="font-semibold text-primary mb-2">Agencia Española de Protección de Datos (AEPD)</p>
              <ul className="space-y-1 text-foreground/80 text-sm">
                <li><strong>Dirección:</strong> C/ Jorge Juan, 6, 28001 Madrid</li>
                <li><strong>Teléfono:</strong> 901 100 099 / 912 663 517</li>
                <li><strong>Web:</strong> <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" 
                className="text-accent hover:underline">www.aepd.es</a></li>
                <li><strong>Sede electrónica:</strong> <a href="https://sedeagpd.gob.es" target="_blank" 
                rel="noopener noreferrer" className="text-accent hover:underline">sedeagpd.gob.es</a></li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">10. Seguridad de los Datos</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              BEOSYS ha adoptado las medidas técnicas y organizativas necesarias para garantizar la seguridad 
              e integridad de los datos personales que trata, así como para evitar su pérdida, alteración, 
              tratamiento o acceso no autorizado, teniendo en cuenta el estado de la tecnología, la naturaleza 
              de los datos y los riesgos a los que están expuestos.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              Entre las medidas de seguridad implementadas se incluyen:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80 mt-3">
              <li>Cifrado de comunicaciones mediante protocolo HTTPS/SSL</li>
              <li>Sistemas de prevención de intrusiones y cortafuegos</li>
              <li>Control de accesos mediante autenticación y perfiles de usuario</li>
              <li>Copias de seguridad periódicas y planes de recuperación</li>
              <li>Formación y concienciación del personal en materia de protección de datos</li>
              <li>Acuerdos de confidencialidad con todos los empleados y colaboradores</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">11. Menores de Edad</h2>
            <p className="text-foreground/80 leading-relaxed">
              Los servicios de BEOSYS están dirigidos a personas mayores de 18 años. No recopilamos de forma 
              intencionada datos personales de menores de 14 años. Si es menor de 14 años, necesita el 
              consentimiento de sus padres o tutores para facilitarnos sus datos. Si detectamos que hemos 
              recopilado datos de menores sin el consentimiento adecuado, procederemos a eliminarlos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">12. Actualización de la Política</h2>
            <p className="text-foreground/80 leading-relaxed">
              BEOSYS se reserva el derecho de modificar la presente Política de Privacidad para adaptarla 
              a novedades legislativas, jurisprudenciales, criterios de la autoridad de control o a cambios 
              en nuestros servicios. En caso de modificación sustancial, se informará a los usuarios mediante 
              aviso en el sitio web o por correo electrónico (si disponemos de su dirección) con la debida 
              antelación a su entrada en vigor.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">13. Aceptación y Consentimiento</h2>
            <p className="text-foreground/80 leading-relaxed">
              El uso de este sitio web y el envío de datos personales a través de los formularios implica 
              que ha leído y acepta expresamente esta Política de Privacidad. Mediante el marcado de la 
              casilla correspondiente en el formulario de contacto, el usuario declara que la información 
              y los datos que en él facilita son exactos y veraces, y presta su consentimiento inequívoco 
              al tratamiento de sus datos personales conforme a las finalidades y términos aquí expresados.
            </p>
          </section>
        </div>

        <div className="mt-12 p-6 bg-secondary border-l-4 border-accent">
          <p className="text-sm text-foreground/70">
            <strong className="text-primary">Última actualización:</strong> Diciembre 2024
          </p>
          <p className="text-sm text-foreground/70 mt-2">
            Para cualquier duda sobre esta Política de Privacidad, puede contactar con nuestro Delegado de 
            Protección de Datos en: <strong className="text-accent">dpd@beosys.es</strong>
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
