// data.jsx — Louis · Novedades del producto (changelog)

const CATEGORIES = [
  { id: 'all',   label: 'Todo' },
  { id: 'feat',  label: 'Nuevas funciones' },
  { id: 'ai',    label: 'IA y modelos' },
  { id: 'impr',  label: 'Mejoras' },
  { id: 'integ', label: 'Integraciones' },
  { id: 'mob',   label: 'Móvil' },
  { id: 'sec',   label: 'Seguridad' },
  { id: 'fix',   label: 'Correcciones' },
];

const CAT_LABEL = Object.fromEntries(CATEGORIES.map(c => [c.id, c.label]));

// Tipos -> color/tono del chip
const TYPE_TONE = {
  feat:  'feature',
  ai:    'ai',
  impr:  'improvement',
  integ: 'integration',
  mob:   'mobile',
  sec:   'security',
  fix:   'fix',
};

const FEATURED = {
  version: 'v3.4',
  date: '13 may 2026',
  status: 'Disponible para todos',
  type: 'feat',
  title: 'Análisis multidocumento y el nuevo modelo Louis Reason',
  deck:
    'Sube hasta 200 documentos a la vez y deja que Louis cruce hechos, citas y precedentes entre todos ellos. Estrenamos además un nuevo modelo de razonamiento jurídico, Louis Reason, entrenado con un millón de sentencias verificadas.',
  bullets: [
    'Análisis simultáneo de hasta 200 documentos (PDF, DOCX, OCR de escaneos).',
    'Nuevo modelo Louis Reason: razonamiento paso a paso con citación trazable.',
    'Mapa visual de relaciones entre documentos y partes implicadas.',
    'Exportación a expediente jurídico estructurado en un clic.',
  ],
  author: 'Marta Espósito',
  role: 'Product · Plataforma',
  initials: 'ME',
  metrics: [
    { value: '×8',     label: 'más documentos por sesión' },
    { value: '−42%',   label: 'tiempo medio de análisis' },
    { value: '99,4%',  label: 'precisión en citación trazable' },
  ],
};

const RELEASES = [
  {
    version: 'v3.4.1',
    date: '14 may 2026',
    dateShort: 'Jue · 14',
    type: 'ai',
    status: 'stable',
    title: 'Encuentra la cita exacta, no solo una respuesta',
    deck: 'En investigación jurídica, muchas veces el reto no es saber que existe una respuesta, sino encontrar el soporte preciso. Con Louis, ahora puedes consultar un corpus de más de 70.000 documentos con una sola pregunta en lenguaje natural.',
    author: 'Equipo IA',
    role: 'IA · Investigación',
    articleVideo: 'data/video/1.mov',
    articleBody: {
      lead: 'En investigación jurídica, muchas veces el reto no es saber que existe una respuesta, sino encontrar el soporte preciso: la norma, sentencia, concepto o documento que permite defender una posición con seguridad. Con Louis, ahora puedes hacer una pregunta en lenguaje natural y consultar un corpus jurídico de más de 70.000 documentos. El sistema responde con base en fuentes legales internas, muestra las citas utilizadas, indica la página exacta del documento y subraya el fragmento relevante para que puedas verificarlo directamente en la interfaz.',
      body: 'Esta funcionalidad está diseñada para reducir el tiempo que los abogados dedican a buscar, abrir, leer y contrastar documentos uno por uno. En lugar de empezar desde cero, Louis ayuda a llegar más rápido al punto de partida correcto: una respuesta trazable, con fuente visible y evidencia verificable. La IA no reemplaza el criterio jurídico; lo potencia, porque permite dedicar menos tiempo a la búsqueda mecánica y más tiempo al análisis, la estrategia y la construcción del argumento.',
      videoSection: 'Una persona formula una pregunta jurídica dentro del sistema. Louis consulta el corpus de la firma, genera una respuesta sustentada en documentos legales, muestra las fuentes utilizadas, permite abrir cada documento, identifica la página exacta y subraya el texto relevante.',
      whyItMatters: 'Porque una buena investigación jurídica no depende solo de encontrar información, sino de poder confiar, verificar y citar la fuente correcta.',
      useCases: [
        'Investigar una posición jurídica',
        'Encontrar soporte normativo o jurisprudencial',
        'Validar una hipótesis',
        'Preparar un concepto',
        'Construir una demanda',
        'Contestar un requerimiento',
        'Ubicar rápidamente el fundamento de una respuesta',
      ],
      disclaimer: 'Louis acelera la investigación y mejora la trazabilidad, pero toda respuesta debe ser revisada por el profesional responsable antes de ser usada en un documento, concepto o comunicación con clientes.',
    },
  },
  {
    version: 'v3.3.2',
    date: '06 may 2026',
    dateShort: 'Mar · 06',
    type: 'fix',
    status: 'rolling',
    title: 'Tildes y eñes correctas en exportación a PDF',
    deck:
      'Se solucionó un bug que rompía caracteres latinos extendidos al exportar expedientes con plantillas personalizadas.',
    bullets: [
      'Exportación con tildes, eñes y diéresis correctas en todas las plantillas.',
      'Mejor manejo de PDF/A para presentación ante administración pública.',
      'Hotfix retroactivo: documentos anteriores se reprocesan automáticamente.',
    ],
    author: 'Equipo Documentos',
  },
  {
    version: 'v3.3.1',
    date: '04 may 2026',
    dateShort: 'Dom · 04',
    type: 'impr',
    status: 'stable',
    title: 'Búsqueda de jurisprudencia un 38% más rápida',
    deck:
      'Reescribimos el motor de búsqueda interna sobre el nuevo índice vectorial. Los tiempos medios de consulta caen de 1,3s a 0,8s en cargas habituales.',
    bullets: [
      'Indexado vectorial nuevo con soporte para sinónimos jurídicos.',
      'Filtros guardados por sala, año y tipo de procedimiento.',
      'Sugerencias automáticas de búsquedas relacionadas.',
    ],
    author: 'Equipo Búsqueda',
  },
  {
    version: 'v3.3.0',
    date: '28 abr 2026',
    dateShort: 'Lun · 28 abr',
    type: 'integ',
    status: 'stable',
    title: 'Integraciones con Lefebvre, Notarum y vLex',
    deck:
      'Conecta tus bases jurídicas externas y consulta sentencias y doctrina sin salir de Louis. Disponible en plan Despacho y Enterprise.',
    bullets: [
      'OAuth 1-clic con Lefebvre, Notarum y vLex (más en camino).',
      'Citas y enlaces directos a la fuente original.',
      'Sincronización de favoritos y carpetas existentes.',
    ],
    author: 'Equipo Integraciones',
    badge: 'Despacho · Enterprise',
  },
  {
    version: 'v3.2.5',
    date: '22 abr 2026',
    dateShort: 'Mar · 22 abr',
    type: 'ai',
    status: 'stable',
    title: 'Nuevos prompts oficiales para due diligence',
    deck:
      'Diez plantillas creadas con socios senior de tres despachos del IBEX, listas para usar y editables. Cubren mercantil, laboral y compliance.',
    bullets: [
      'Plantillas verificadas por Garrigues, Cuatrecasas y Pérez-Llorca.',
      'Soporte para escalado: del análisis preliminar al cierre.',
      'Edición compartida dentro del despacho.',
    ],
    author: 'Equipo IA',
  },
  {
    version: 'v3.2.0',
    date: '12 abr 2026',
    dateShort: 'Sáb · 12 abr',
    type: 'mob',
    status: 'stable',
    title: 'App móvil para iPad y Android tablet',
    deck:
      'La versión nativa para tabletas llega con anotación en vista dividida, dictado de notas y modo audiencia sin conexión.',
    bullets: [
      'Anotación a mano alzada con Apple Pencil y stylus equivalentes.',
      'Dictado en castellano, catalán, gallego y euskera.',
      'Modo offline en audiencia: sincroniza al reconectar.',
    ],
    author: 'Equipo Móvil',
    badge: 'iPadOS 17+ · Android 13+',
  },
  {
    version: 'v3.1.4',
    date: '05 abr 2026',
    dateShort: 'Sáb · 05 abr',
    type: 'sec',
    status: 'stable',
    title: 'Auditoría SOC 2 Type II completada',
    deck:
      'Cerramos con éxito la auditoría anual SOC 2 Type II e introducimos cifrado en reposo per-tenant para clientes Enterprise.',
    bullets: [
      'Informe SOC 2 Type II disponible bajo NDA en el Trust Center.',
      'Claves de cifrado per-tenant (BYOK) en plan Enterprise.',
      'Registro de auditoría de todos los accesos de soporte.',
    ],
    author: 'Equipo Seguridad',
    badge: 'Enterprise',
  },
  {
    version: 'v3.1.0',
    date: '28 mar 2026',
    dateShort: 'Sáb · 28 mar',
    type: 'feat',
    status: 'stable',
    title: 'Vista comparativa de sentencias',
    deck:
      'Compara hasta cuatro sentencias en paralelo, con resaltado automático de diferencias en fundamentos de derecho y fallo.',
    bullets: [
      'Hasta 4 sentencias en columnas paralelas.',
      'Diff jurídico: hechos, fundamentos y fallo resaltados.',
      'Compartir como informe a clientes con un enlace.',
    ],
    author: 'Equipo Producto',
  },
  {
    version: 'v3.0.8',
    date: '18 mar 2026',
    dateShort: 'Mié · 18 mar',
    type: 'impr',
    status: 'stable',
    title: 'Carpetas inteligentes y etiquetas anidadas',
    deck:
      'Reorganizamos el panel lateral para soportar carpetas anidadas, etiquetas con color y vistas guardadas por equipo.',
    bullets: [
      'Carpetas anidadas hasta 5 niveles.',
      'Etiquetas con color y emoji opcional.',
      'Vistas compartidas a nivel de despacho.',
    ],
    author: 'Equipo Producto',
  },
];

const ROADMAP = [
  {
    quarter: 'Junio 2026',
    title: 'Asistente de redacción contractual con Louis Reason',
    deck: 'Borradores de contratos a partir de term-sheets con citación obligatoria de cláusulas tipo.',
    eta: 'Beta cerrada en junio',
    progress: 70,
  },
  {
    quarter: 'Julio 2026',
    title: 'Modo voz: dictado bidireccional en audiencia',
    deck: 'Habla con Louis durante la vista y recibe respuestas leídas, con transcripción y citación a posteriori.',
    eta: 'Beta abierta en julio',
    progress: 40,
  },
  {
    quarter: 'Q3 2026',
    title: 'Edición LATAM: jurisprudencia de México, Colombia, Chile y Argentina',
    deck: 'Cobertura completa de cuatro países, con guías de equivalencias entre jurisdicciones.',
    eta: 'Anuncio Q3',
    progress: 20,
  },
];

const STATUS = {
  systemUp: '99,998%',
  model: 'Louis Reason · v1.0',
  region: 'eu-west · es-mad',
  lastIncident: 'Ningún incidente en los últimos 47 días',
};

// Carrusel del hero: 5 highlights con datos para variante "tarjeta" y "vídeo".
const CAROUSEL = [
  {
    version: 'v3.4', type: 'feat', date: '13 may 2026',
    label: 'Función nueva',
    status: 'Disponible para todos',
    title: 'Análisis multidocumento y el nuevo modelo Louis Reason',
    deck:
      'Sube hasta 200 documentos a la vez y deja que Louis cruce hechos, citas y precedentes entre todos ellos. Estrenamos además un nuevo modelo de razonamiento jurídico, Louis Reason, entrenado con un millón de sentencias verificadas.',
    bullets: [
      'Análisis simultáneo de hasta 200 documentos (PDF, DOCX, OCR de escaneos).',
      'Nuevo modelo Louis Reason: razonamiento paso a paso con citación trazable.',
      'Mapa visual de relaciones entre documentos y partes implicadas.',
      'Exportación a expediente jurídico estructurado en un clic.',
    ],
    author: 'Marta Espósito', role: 'Product · Plataforma', initials: 'ME',
    youtubeVideo: 'https://www.youtube.com/watch?v=UxbULt_hCdA',
    youtubeTitle: 'Video destacado de Louis Reason',
    mock: {
      primary: 'Analizando · 184 documentos',
      primaryMeta: '2,7s',
      secondary: '23 citas cruzadas encontradas',
    },
    metrics: [
      { value: '×8',    label: 'más documentos por sesión' },
      { value: '−42%',  label: 'tiempo medio de análisis' },
      { value: '99,4%', label: 'precisión en citación trazable' },
    ],
    video: {
      duration: '4:18',
      progress: 22,
      host: 'Marta Espósito',
      coHost: 'Sergio Lara',
      chapter: 'Demo: cruce de 184 escrituras',
      chapters: [
        { t: '0:00', label: 'Qué hemos cambiado' },
        { t: '0:48', label: 'Demo multidocumento' },
        { t: '2:14', label: 'Louis Reason en directo' },
        { t: '3:30', label: 'Disponibilidad y precios' },
      ],
    },
  },
  {
    version: 'v3.3.0', type: 'integ', date: '28 abr 2026',
    status: 'Despacho · Enterprise',
    title: 'Integraciones nativas con Lefebvre, Notarum y vLex',
    deck:
      'Consulta tus bases jurídicas externas sin salir de Louis. OAuth 1-clic, sincronización de favoritos y enlaces directos a la fuente original.',
    bullets: [
      'Lefebvre, Notarum y vLex listos. CIVITAS y Aranzadi en beta.',
      'Citas trazadas hasta la fuente original con enlace permanente.',
      'Sincronización bidireccional de carpetas y favoritos.',
    ],
    author: 'Pablo Ríos', role: 'Integraciones', initials: 'PR',
    youtubeVideo: 'https://www.youtube.com/watch?v=YmQ7jRgf4f0',
    youtubeTitle: 'Video destacado de integraciones Louis',
    metrics: [
      { value: '3',     label: 'plataformas activas' },
      { value: '1-clic',label: 'autenticación OAuth' },
      { value: '+12',   label: 'fuentes en roadmap' },
    ],
    video: {
      duration: '3:02', progress: 0,
      host: 'Pablo Ríos', coHost: 'Inés Vázquez',
      chapter: 'Tour por la nueva pantalla de fuentes',
      chapters: [
        { t: '0:00', label: 'Por qué integramos' },
        { t: '0:36', label: 'Conectar Lefebvre' },
        { t: '1:48', label: 'Citas trazables' },
        { t: '2:30', label: 'Roadmap de fuentes' },
      ],
    },
  },
  {
    version: 'v3.2.0', type: 'mob', date: '12 abr 2026',
    status: 'iPadOS 17+ · Android 13+',
    title: 'App móvil nativa para iPad y Android tablet',
    deck:
      'Anotación en vista dividida con Apple Pencil, dictado en cuatro idiomas y modo audiencia sin conexión que sincroniza al volver.',
    bullets: [
      'Vista dividida con anotación a mano alzada.',
      'Dictado en castellano, catalán, gallego y euskera.',
      'Modo audiencia offline con sincronización diferida.',
    ],
    author: 'Núria Capdevila', role: 'Móvil', initials: 'NC',
    youtubeVideo: 'https://www.youtube.com/watch?v=UxbULt_hCdA',
    youtubeTitle: 'Video destacado de Louis Reason',
    metrics: [
      { value: '2',    label: 'plataformas nativas' },
      { value: '4',    label: 'idiomas en dictado' },
      { value: '100%', label: 'funciona sin conexión' },
    ],
    video: {
      duration: '2:45', progress: 0,
      host: 'Núria Capdevila', coHost: 'Tomás Salgado',
      chapter: 'Prueba en una audiencia real',
      chapters: [
        { t: '0:00', label: 'La app en 60 segundos' },
        { t: '1:02', label: 'Dictado plurilingüe' },
        { t: '1:58', label: 'Modo audiencia offline' },
      ],
    },
  },
  {
    version: 'v3.2.5', type: 'ai', date: '22 abr 2026',
    status: 'Estable',
    title: 'Plantillas oficiales de due diligence verificadas',
    deck:
      'Diez prompts diseñados con socios senior de Garrigues, Cuatrecasas y Pérez-Llorca. Cubren mercantil, laboral y compliance, con edición compartida dentro del despacho.',
    bullets: [
      'Plantillas revisadas por tres despachos del IBEX.',
      'Soporte para escalado: del análisis preliminar al cierre.',
      'Edición compartida y versiones a nivel de despacho.',
    ],
    author: 'Diego Ramírez', role: 'Equipo IA', initials: 'DR',
    youtubeVideo: 'https://www.youtube.com/watch?v=UxbULt_hCdA',
    youtubeTitle: 'Video destacado de Louis Reason',
    metrics: [
      { value: '10',   label: 'plantillas verificadas' },
      { value: '3',    label: 'despachos co-autores' },
      { value: '−61%', label: 'tiempo de setup inicial' },
    ],
    video: {
      duration: '5:12', progress: 0,
      host: 'Diego Ramírez', coHost: 'Helena Bardají',
      chapter: 'Cómo hicimos las plantillas',
      chapters: [
        { t: '0:00', label: 'El problema del prompt' },
        { t: '1:24', label: 'Trabajar con socios senior' },
        { t: '3:00', label: 'Recorrido por las 10 plantillas' },
        { t: '4:30', label: 'Cómo crear la tuya' },
      ],
    },
  },
  {
    version: 'v3.1.0', type: 'feat', date: '28 mar 2026',
    status: 'Estable',
    title: 'Encuentra la cita exacta, no solo una respuesta',
    deck:
      'Louis acelera la investigación y mejora la trazabilidad, pero toda respuesta debe ser revisada por el profesional responsable antes de ser usada en un documento, concepto o comunicación con clientes.',
    bullets: [
      'Hasta 4 sentencias en columnas paralelas.',
      'Diff jurídico: hechos, fundamentos y fallo destacados.',
      'Compartir como informe a clientes con enlace.',
    ],
    author: 'Andrea Soler', role: 'Producto', initials: 'AS',
    youtubeVideo: 'https://youtu.be/4Yy4r0_gBII',
    youtubeTitle: 'Video destacado de cita exacta Louis',
    metrics: [
      { value: '4',    label: 'sentencias en paralelo' },
      { value: '×3',   label: 'velocidad de comparación' },
      { value: '1',    label: 'clic para exportar' },
    ],
    video: {
      duration: '3:38', progress: 0,
      host: 'Andrea Soler', coHost: '',
      chapter: 'Comparar 4 sentencias del TS',
      chapters: [
        { t: '0:00', label: 'Cuándo usar la vista' },
        { t: '1:10', label: 'Diff jurídico' },
        { t: '2:35', label: 'Exportar a informe' },
      ],
    },
  },
];

Object.assign(window, {
  CATEGORIES, CAT_LABEL, TYPE_TONE, FEATURED, RELEASES, ROADMAP, STATUS, CAROUSEL,
});
