import { ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AvisoLegal() {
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
        <h1 className="text-4xl font-bold text-primary mb-8">Aviso Legal</h1>
        
        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. Datos Identificativos</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad 
              de la Información y Comercio Electrónico, se informa a los usuarios de los datos identificativos 
              del titular del sitio web:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80">
              <li><strong>Razón Social:</strong> BEOSYS SOLUCIONES TÉCNICAS Y TECNOLÓGICAS, S.L.</li>
              <li><strong>CIF:</strong> B51234567</li>
              <li><strong>Domicilio Social:</strong> Calle Ingenieros, 28, 51001 Ceuta, España</li>
              <li><strong>Registro Mercantil:</strong> Inscrita en el Registro Mercantil de Ceuta, Tomo 425, Folio 88, Hoja CE-12345</li>
              <li><strong>Correo electrónico:</strong> info@beosys.es</li>
              <li><strong>Teléfono:</strong> +34 956 51 23 45</li>
              <li><strong>Actividad:</strong> Ingeniería, tecnología, construcción, suministros industriales y servicios técnicos integrales</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. Objeto</h2>
            <p className="text-foreground/80 leading-relaxed">
              El presente aviso legal regula el uso y utilización del sitio web www.beosys.es, del que es 
              titular BEOSYS SOLUCIONES TÉCNICAS Y TECNOLÓGICAS, S.L. La navegación por el sitio web atribuye 
              la condición de usuario del mismo e implica la aceptación plena y sin reservas de todas y cada 
              una de las disposiciones incluidas en este Aviso Legal, que pueden ser modificadas sin 
              notificación previa por parte de BEOSYS.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. Condiciones de Uso</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              El usuario se compromete a utilizar el sitio web, sus contenidos y servicios de conformidad 
              con la ley, el presente Aviso Legal, las buenas costumbres y el orden público. El usuario se 
              obliga a hacer un uso adecuado de los contenidos y servicios que BEOSYS ofrece a través de 
              su sitio web y a no emplearlos para:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80">
              <li>Difundir contenidos delictivos, violentos, pornográficos, racistas, xenófobos, ofensivos, 
              de apología del terrorismo o, en general, contrarios a la ley o al orden público.</li>
              <li>Introducir en la red virus informáticos o realizar actuaciones susceptibles de alterar, 
              estropear, interrumpir o generar errores o daños en los documentos electrónicos, datos o 
              sistemas físicos y lógicos de BEOSYS o de terceras personas.</li>
              <li>Intentar acceder a las cuentas de correo electrónico de otros usuarios o a áreas 
              restringidas de los sistemas informáticos de BEOSYS o de terceros.</li>
              <li>Vulnerar los derechos de propiedad intelectual o industrial, así como violar la 
              confidencialidad de la información de BEOSYS o de terceros.</li>
              <li>Suplantar la identidad de cualquier otro usuario.</li>
              <li>Reproducir, copiar, distribuir, poner a disposición o de cualquier otra forma comunicar 
              públicamente, transformar o modificar los contenidos, a menos que se cuente con la autorización 
              del titular de los correspondientes derechos.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Propiedad Intelectual e Industrial</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Todos los contenidos del sitio web, entendiendo por estos, a título meramente enunciativo, 
              textos, fotografías, gráficos, imágenes, iconos, tecnología, software, links y demás contenidos 
              audiovisuales o sonoros, así como su diseño gráfico y códigos fuente (en adelante, "los Contenidos"), 
              son propiedad intelectual de BEOSYS o de terceros, sin que puedan entenderse cedidos al usuario 
              ninguno de los derechos de explotación reconocidos por la normativa vigente en materia de 
              propiedad intelectual sobre los mismos.
            </p>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Las marcas, nombres comerciales o signos distintivos son titularidad de BEOSYS o de terceros, 
              sin que pueda entenderse que el acceso al sitio web atribuya ningún derecho sobre las citadas 
              marcas, nombres comerciales y/o signos distintivos.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              Queda expresamente prohibida la reproducción, distribución, comunicación pública, transformación 
              o cualquier otra actividad que se pueda realizar con los Contenidos sin autorización previa y 
              por escrito de BEOSYS o, en su caso, del titular de los derechos correspondientes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">5. Exclusión de Responsabilidad</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              BEOSYS no se hace responsable, en ningún caso, de los siguientes aspectos:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/80">
              <li>La continuidad y disponibilidad de los contenidos del sitio web.</li>
              <li>La ausencia de errores en dichos contenidos ni la corrección de cualquier defecto que 
              pudiera ocurrir.</li>
              <li>La ausencia de virus y/o demás componentes dañinos en el sitio web o en el servidor 
              que lo suministra.</li>
              <li>La invulnerabilidad del sitio web y/o la inexpugnabilidad de las medidas de seguridad 
              que se adopten en el mismo.</li>
              <li>Los daños o perjuicios causados por el uso indebido del sitio web por parte de cualquier 
              usuario.</li>
              <li>El contenido de los sitios web a los que se pueda acceder desde enlaces incluidos en 
              el sitio web de BEOSYS.</li>
            </ul>
            <p className="text-foreground/80 leading-relaxed mt-4">
              BEOSYS se reserva el derecho de suspender temporalmente, y sin necesidad de previo aviso, 
              la accesibilidad al sitio web con motivo de operaciones de mantenimiento, reparación, 
              actualización o mejora.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">6. Enlaces (Links)</h2>
            <p className="text-foreground/80 leading-relaxed mb-4">
              En el caso de que en el sitio web se incluyesen enlaces o hipervínculos hacia otros sitios 
              de Internet, BEOSYS no ejercerá ningún tipo de control sobre dichos sitios y contenidos. 
              En ningún caso, BEOSYS asumirá responsabilidad alguna por los contenidos de algún enlace 
              perteneciente a un sitio web ajeno, ni garantizará la disponibilidad técnica, calidad, 
              fiabilidad, exactitud, amplitud, veracidad, validez y constitucionalidad de cualquier 
              material o información contenida en ninguno de dichos hipervínculos u otros sitios de Internet.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              Si cualquier usuario, entidad o sitio web desease establecer algún tipo de enlace hacia 
              el sitio web de BEOSYS deberá solicitar autorización previa por escrito a BEOSYS.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">7. Modificaciones</h2>
            <p className="text-foreground/80 leading-relaxed">
              BEOSYS se reserva el derecho de efectuar sin previo aviso las modificaciones que considere 
              oportunas en su sitio web, pudiendo cambiar, suprimir o añadir tanto los contenidos y servicios 
              que se presten a través de la misma como la forma en la que éstos aparezcan presentados o 
              localizados en sus servidores.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">8. Protección de Datos</h2>
            <p className="text-foreground/80 leading-relaxed">
              BEOSYS se compromete al cumplimiento de su obligación de secreto respecto de los datos de 
              carácter personal y de su deber de tratarlos con confidencialidad. A estos efectos, adoptará 
              las medidas necesarias para evitar su alteración, pérdida, tratamiento o acceso no autorizado. 
              Para más información, consulte nuestra Política de Privacidad.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">9. Legislación Aplicable y Jurisdicción</h2>
            <p className="text-foreground/80 leading-relaxed">
              Las presentes condiciones se rigen por la legislación española vigente. Para la resolución 
              de cualquier controversia relativa a la interpretación o aplicación de este Aviso Legal, 
              las partes se someten expresamente a los Juzgados y Tribunales del domicilio del usuario 
              si se trata de un consumidor, o a los Juzgados y Tribunales de Ceuta si el usuario no tiene 
              la condición de consumidor.
            </p>
          </section>
        </div>

        <div className="mt-12 p-6 bg-secondary border-l-4 border-accent">
          <p className="text-sm text-foreground/70">
            <strong className="text-primary">Última actualización:</strong> Diciembre 2024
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
