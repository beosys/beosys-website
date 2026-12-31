// Datos de la empresa y contenido de la web. Todo sale del documento corporativo
// y de lo confirmado por BEOSYS: no añadir aquí cifras, certificados ni clientes sin respaldo.

export const SITE = 'https://www.beosys.es';

export const EMPRESA = {
  marca: 'BEOSYS',
  razonSocial: 'BEO Suministros y Servicios, S.L.',
  cif: 'B26805325',
  calle: 'Paseo Alcalde Sánchez Prados, 18',
  cp: '51001',
  ciudad: 'Ceuta',
  telefono: '+34 635 614 171',
  telefonoHref: 'tel:+34635614171',
  email: 'info@beosys.es',
  horario: 'Lunes a viernes, de 9:00 a 18:00',
};

// La distribución de seguros obliga a identificarse (RDL 3/2020, arts. 137, 144 y 158).
// Mientras sea null, la web no ofrece seguros. Al rellenarlo se activan la página y los enlaces.
export const SEGUROS: null | { identificacion: string; registro: string } = null;

export interface Servicio {
  slug: string;
  nombre: string;
  resumen: string;
  detalle: string;
  incluye: string[];
  para: string;
  descripcion: string;
}

export const SERVICIOS: Servicio[] = [
  {
    slug: 'suministros',
    nombre: 'Suministros',
    resumen: 'Material de oficina, higiénico, sanitario y técnico, con pedidos puntuales o recurrentes.',
    detalle: 'Gestionamos materiales, productos y equipamiento para centros públicos, empresas, eventos e instalaciones. Ajustamos cada pedido al uso, el plazo y el presupuesto.',
    incluye: ['Suministros para oficinas, centros e instalaciones', 'Equipamiento auxiliar para servicios y programas', 'Material higiénico, sanitario o técnico', 'Pedidos recurrentes y necesidades puntuales', 'Coordinación logística y seguimiento de entregas'],
    para: 'Centros administrativos, educativos y asistenciales, empresas y organizadores de eventos.',
    descripcion: 'Suministro de material de oficina, higiénico, sanitario y técnico en Ceuta para administraciones, centros y empresas. Pedidos puntuales o recurrentes.',
  },
  {
    slug: 'servicios-auxiliares',
    nombre: 'Servicios auxiliares',
    resumen: 'Conserjería, control de accesos y atención a usuarios en centros y edificios.',
    detalle: 'Aportamos personal y coordinación para el funcionamiento diario de centros, edificios e instalaciones, públicos o privados.',
    incluye: ['Control de accesos y conserjería', 'Información y atención a usuarios', 'Apoyo operativo en centros e instalaciones', 'Soporte en actividades y eventos', 'Gestión básica de espacios y servicios generales'],
    para: 'Administraciones, centros con atención al público, comunidades y entidades gestoras.',
    descripcion: 'Conserjería, control de accesos y atención a usuarios en Ceuta para administraciones, centros, comunidades y empresas.',
  },
  {
    slug: 'mantenimiento',
    nombre: 'Mantenimiento',
    resumen: 'Mantenimiento preventivo y correctivo, reformas y adecuación de espacios.',
    detalle: 'Conservamos, reparamos y adaptamos edificios, instalaciones y espacios. Coordinamos los oficios que necesita cada trabajo para que usted trate con una sola empresa.',
    incluye: ['Mantenimiento preventivo y correctivo', 'Reformas, adecuaciones y mejoras', 'Conservación de edificios e instalaciones', 'Coordinación de oficios y trabajos técnicos', 'Actuaciones puntuales o servicios periódicos'],
    para: 'Edificios públicos, centros educativos y deportivos, comunidades y empresas.',
    descripcion: 'Mantenimiento de edificios e instalaciones en Ceuta: preventivo, correctivo, reformas y adecuación de espacios públicos y privados.',
  },
  {
    slug: 'tecnologia',
    nombre: 'Tecnología',
    resumen: 'Herramientas de gestión, equipos, soporte y digitalización de procesos.',
    detalle: 'Ayudamos a mejorar procesos con herramientas digitales y sistemas informáticos adaptados a cada entidad.',
    incluye: ['Software, aplicaciones y soluciones digitales', 'Implantación de herramientas de gestión', 'Equipos y sistemas tecnológicos', 'Mantenimiento y soporte técnico', 'Digitalización de procesos administrativos o empresariales'],
    para: 'Entidades públicas y empresas que quieren ordenar o modernizar su gestión.',
    descripcion: 'Software, herramientas de gestión, equipos y soporte técnico en Ceuta para entidades públicas y empresas.',
  },
  {
    slug: 'formacion',
    nombre: 'Formación',
    resumen: 'Cursos presenciales, en línea o mixtos, con contenidos a medida.',
    detalle: 'Preparamos formación para trabajadores, usuarios y colectivos, con contenidos adaptados a cada grupo.',
    incluye: ['Cursos presenciales, en línea o mixtos', 'Seminarios y jornadas técnicas', 'Capacitación profesional para empresas', 'Formación para colectivos y programas públicos', 'Diseño de contenidos para cada cliente'],
    para: 'Administraciones con programas formativos, empresas, centros y entidades sociales.',
    descripcion: 'Cursos, seminarios y formación a medida en Ceuta para administraciones, empresas y programas públicos.',
  },
  {
    slug: 'eventos',
    nombre: 'Eventos y campañas',
    resumen: 'Actos institucionales, jornadas, ferias y campañas informativas.',
    detalle: 'Organizamos actos, jornadas, ferias, congresos y campañas, desde la planificación hasta el control de asistentes.',
    incluye: ['Planificación y coordinación de eventos', 'Logística, atención y control de asistentes', 'Materiales y apoyo técnico', 'Comunicación y difusión', 'Publicidad institucional y corporativa'],
    para: 'Instituciones, entidades culturales y deportivas, y empresas.',
    descripcion: 'Organización de actos institucionales, jornadas, ferias y campañas informativas en Ceuta.',
  },
  {
    slug: 'higiene',
    nombre: 'Higiene y control de plagas',
    resumen: 'Desinfección, desinsectación, desratización y material higiénico.',
    detalle: 'Cuidamos la seguridad higiénica de los espacios con tratamientos, medidas preventivas y suministro de producto.',
    incluye: ['Desinfección, desinsectación y desratización', 'Control de plagas y tratamientos higiénico-sanitarios', 'Suministro de material sanitario e higiénico', 'Actuaciones preventivas en centros y espacios', 'Apoyo a instalaciones con atención al público'],
    para: 'Centros educativos y asistenciales, edificios públicos, comunidades y locales.',
    descripcion: 'Desinfección, desinsectación, desratización y control de plagas en Ceuta para centros, edificios y empresas.',
  },
  {
    slug: 'consultoria',
    nombre: 'Consultoría y proyectos',
    resumen: 'Planificación, mejora de procesos y coordinación de proyectos.',
    detalle: 'Apoyamos a empresas, entidades y administraciones en la planificación, la organización interna y el desarrollo de proyectos.',
    incluye: ['Consultoría empresarial y estratégica', 'Gestión y coordinación de proyectos', 'Mejora de procesos internos', 'Apoyo a empresas contratistas', 'Planificación de servicios y recursos'],
    para: 'Empresas contratistas, entidades y administraciones.',
    descripcion: 'Consultoría, gestión de proyectos y mejora de procesos en Ceuta para empresas contratistas, entidades y administraciones.',
  },
  {
    slug: 'atencion-ciudadana',
    nombre: 'Atención ciudadana',
    resumen: 'Atención telefónica, información al usuario y gestión de incidencias.',
    detalle: 'Nos encargamos de la atención telefónica, la información y la gestión de consultas para que su equipo se centre en su trabajo.',
    incluye: ['Centro de llamadas y atención telefónica', 'Información al usuario o ciudadano', 'Gestión de consultas e incidencias', 'Apoyo a campañas institucionales', 'Externalización de procesos administrativos o comerciales'],
    para: 'Administraciones, entidades con atención al público y empresas.',
    descripcion: 'Atención telefónica, información al ciudadano y gestión de consultas e incidencias para administraciones y empresas de Ceuta.',
  },
];

export const METODO = [
  ['Escucha y diagnóstico', 'Analizamos la necesidad, los plazos, las condiciones del servicio y los objetivos.'],
  ['Propuesta técnica y operativa', 'Preparamos una solución realista para sus recursos, su presupuesto y sus exigencias.'],
  ['Coordinación de medios', 'Organizamos proveedores, personal, materiales y tecnología.'],
  ['Ejecución controlada', 'Prestamos el servicio, mantenemos la comunicación y controlamos las incidencias.'],
  ['Seguimiento y mejora', 'Revisamos el resultado, atendemos sus observaciones y proponemos mejoras.'],
] as const;

export const COMPROMISOS = [
  'Cumplir los plazos y las condiciones acordadas',
  'Planificar cada servicio antes de empezar',
  'Informar con claridad durante el trabajo',
  'Registrar y seguir las incidencias',
  'Adaptarnos a los procedimientos de cada entidad',
  'Mantener la documentación en orden',
];

export const FAQ = [
  ['¿Trabajan con administraciones públicas?', 'Sí. Prestamos servicios y suministros a administraciones, organismos, centros e instituciones.'],
  ['¿Colaboran con empresas adjudicatarias?', 'Sí. Actuamos como proveedor de apoyo para empresas que ejecutan contratos públicos y necesitan suministros, personal auxiliar, mantenimiento, formación o tecnología.'],
  ['¿Se puede contratar un servicio puntual?', 'Sí. Atendemos necesidades puntuales, servicios recurrentes y proyectos concretos.'],
  ['¿Trabajan solo en Ceuta?', 'Nuestra sede está en Ceuta y es donde más trabajamos. Podemos estudiar proyectos en otros lugares si el servicio lo permite.'],
] as const;

export interface Meta { path: string; title: string; description: string; index?: boolean }

export const PAGINAS: Meta[] = [
  { path: '/', title: 'BEOSYS | Suministros, servicios y mantenimiento en Ceuta', description: 'Suministros, servicios auxiliares, mantenimiento, tecnología y formación para administraciones públicas, empresas adjudicatarias y organizaciones en Ceuta.' },
  { path: '/servicios', title: 'Servicios para administraciones y empresas en Ceuta | BEOSYS', description: 'Nueve servicios con un solo interlocutor: suministros, servicios auxiliares, mantenimiento, tecnología, formación, eventos, higiene, consultoría y atención ciudadana.' },
  ...SERVICIOS.map((s) => ({ path: `/servicios/${s.slug}`, title: `${s.nombre} en Ceuta | BEOSYS`, description: s.descripcion })),
  { path: '/sector-publico', title: 'Proveedor para administraciones públicas en Ceuta | BEOSYS', description: 'Suministros y servicios para administraciones, organismos y centros públicos de Ceuta, con planificación, seguimiento y documentación en orden.' },
  { path: '/empresas-adjudicatarias', title: 'Apoyo a empresas adjudicatarias en Ceuta | BEOSYS', description: 'Proveedor local para empresas que ejecutan contratos públicos en Ceuta: suministros, personal auxiliar, mantenimiento, formación y tecnología.' },
  ...(SEGUROS ? [{ path: '/seguros', title: 'Seguros para empresas y contratos en Ceuta | BEOSYS', description: 'Seguros para empresas, contratos, eventos e instalaciones en Ceuta.' }] : []),
  { path: '/empresa', title: 'La empresa: quiénes somos y cómo trabajamos | BEOSYS', description: 'BEOSYS es una empresa de Ceuta que coordina suministros y servicios para administraciones, empresas y entidades. Método de trabajo y compromisos.' },
  { path: '/ficha-de-proveedor', title: 'Ficha de proveedor | BEOSYS', description: 'Datos fiscales, contacto y servicios de BEO Suministros y Servicios, S.L. en una hoja para consultar o descargar en PDF.' },
  { path: '/contacto', title: 'Contacto y solicitud de propuesta | BEOSYS', description: 'Solicite una propuesta a BEOSYS. Teléfono +34 635 614 171, info@beosys.es. Paseo Alcalde Sánchez Prados, 18, Ceuta.' },
  { path: '/aviso-legal', title: 'Aviso legal | BEOSYS', description: 'Aviso legal del sitio web www.beosys.es.' },
  { path: '/politica-de-privacidad', title: 'Política de privacidad | BEOSYS', description: 'Cómo trata BEOSYS los datos personales.' },
  { path: '/politica-de-cookies', title: 'Política de cookies | BEOSYS', description: 'Uso de cookies en www.beosys.es.' },
];

export const NO_ENCONTRADA: Meta = { path: '/404', title: 'Página no encontrada | BEOSYS', description: 'La página que busca no existe.', index: false };

export const metaDe = (path: string) => PAGINAS.find((p) => p.path === (path.replace(/\/+$/, '') || '/')) ?? NO_ENCONTRADA;
