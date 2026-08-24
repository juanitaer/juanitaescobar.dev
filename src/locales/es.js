const es = {
  seo: {
    title: 'Juanita Escobar | Desarrolladora Web y Productos Digitales',
    description: 'Desarrollo sitios web y productos digitales a medida para empresas y proyectos que necesitan comunicar, vender y funcionar mejor.',
    ogTitle: 'Juanita Escobar | Desarrolladora Web y Productos Digitales',
    ogDescription: 'Desarrollo sitios web y productos digitales a medida para empresas y proyectos que necesitan comunicar, vender y funcionar mejor.',
    ogLocale: 'es_CO',
  },
  nav: {
    availability: 'DISPONIBLE PARA PROYECTOS', projects: 'PROYECTOS', services: 'SERVICIOS', about: 'SOBRE MÍ', talk: 'HABLEMOS',
    desktopLabel: 'Navegación principal', mobileLabel: 'Navegación móvil', open: 'Abrir menú de navegación', close: 'Cerrar menú de navegación',
    language: 'IDIOMA', spanish: 'ESPAÑOL', english: 'ENGLISH', brandAlt: 'Juanita Escobar — Desarrolladora web',
  },
  system: { currentMode: 'MODO ACTUAL', modes: { THINKING: 'PENSANDO', DESIGNING: 'DISEÑANDO', BUILDING: 'CONSTRUYENDO', SHIPPING: 'PUBLICANDO' } },
  hero: {
    kicker: 'DESARROLLO WEB / PRODUCTOS DIGITALES — COLOMBIA', title: ['SOLUCIONES', 'DIGITALES', 'QUE FUNCIONAN.'],
    copy: 'Diseño y desarrollo sitios web y productos digitales para negocios que necesitan comunicar, vender y funcionar mejor.',
    projects: 'VER PROYECTOS', projectCta: 'CUÉNTAME TU PROYECTO ↗', techLabel: 'TECNOLOGÍAS / CAPACIDADES', techItems: 'React · CSS · Node.js · PostgreSQL',
    signalsLabel: 'Señales de producto de proyectos seleccionados',
    cards: [
      { case: 'CASO_01 / RENTAINER', status: 'EN LÍNEA', metric: '20+', label: 'CONFIGURACIONES', chips: ['CATÁLOGO','COTIZACIÓN','CONVERSIÓN'], bullets: ['Servidor unificado','Catálogo modular','Flujo comercial centralizado'], footer: '1 SISTEMA CENTRAL' },
      { case: 'CASO_02 / G&V', status: 'EN LÍNEA', metric: '1ª', label: 'WEB PROPIA', chips: ['METODOLOGÍA','EQUIPO','CONFIANZA'], bullets: ['Dominio propio','Optimización técnica','Diseño adaptable','Solicitudes trazables'], footer: 'PRESENCIA DIGITAL LEGAL' },
      { case: 'CASO_03 / TEPPACK', status: 'EN REVISIÓN', metric: 'B2B', label: 'SISTEMA', chips: ['CATÁLOGO TÉCNICO','EVALUACIÓN','CONVERSIÓN'], bullets: ['Comunicación industrial','Líneas de empaque','Solicitud técnica','Navegación por soluciones'], footer: 'SITIO CORPORATIVO TÉCNICO' },
      { case: 'CASO_04 / CRIADOR', status: 'EN DESARROLLO', metric: '4', label: 'MÓDULOS NÚCLEO', chips: ['GENEALOGÍA','SANIDAD','OPERATIVA'], bullets: ['Panel central','Reportes','Seguimiento por ejemplar','Sistema de gestión'], footer: '1 SISTEMA CENTRAL' },
    ],
    dividerLabel: 'Transición hacia proyectos seleccionados', divider: ['SISTEMAS WEB','PRODUCTOS DIGITALES','SISTEMA DE COMERCIO','INFRAESTRUCTURA DE CONFIANZA','SISTEMA INDUSTRIAL','SISTEMA OPERATIVO'],
  },
  projects: {
    eyebrow: 'TRABAJO DESTACADO', title: ['PROYECTOS','EN CONTEXTO'], system: 'SISTEMA DE PROYECTOS / 04 CASOS', intro: '4 sistemas digitales. Diseño y desarrollo alineados con contextos reales de negocio.',
    inspectorLabel: 'Metadata del proyecto activo', activeDetail: 'CASO ACTIVO / DETALLE', fields: { case: 'CASO', type: 'TIPO', status: 'ESTADO', focus: 'ENFOQUE', role: 'ROL', stack: 'TECNOLOGÍAS' },
    listLabel: 'Listado de proyectos', open: 'ABRIR CASO →', close: 'CERRAR CASO ↑', archived: 'ARCHIVADO', opened: 'ABIERTO', imageAlt: 'Vista principal de',
    items: [
      { id:'rentainer',number:'01',file:'CASO_01.RENTAINER',category:'WEB COMERCIAL',name:'Rentainer',summary:'Catálogo modular orientado a exploración y cotización.',description:'Catálogo web diseñado para presentar soluciones modulares con claridad y llevar al cliente de la exploración a la cotización.',tags:['WEB COMERCIAL','CATÁLOGO','CONVERSIÓN'],cta:'VISITAR SITIO',externalLabel:'Visitar sitio web de Rentainer',rowStatus:'ABIERTO',projectStatus:'EN LÍNEA',focus:'CATÁLOGO / CONVERSIÓN',role:'DISEÑO + DESARROLLO',stack:'HTML / CSS / JAVASCRIPT'},
      { id:'gv',number:'02',file:'CASO_02.GV',category:'WEB CORPORATIVA',name:'G&V',title:'Consultores Jurídicos',summary:'Presencia digital clara para una firma legal especializada.',description:'Primera presencia web propia de G&V, diseñada y desarrollada desde cero para llevar la firma de las redes sociales a un ecosistema digital profesional y confiable.',tags:['PRESENCIA DIGITAL','ADAPTABLE','CONFIANZA'],cta:'VISITAR SITIO',externalLabel:'Visitar sitio web de G&V Consultores Jurídicos',rowStatus:'ABIERTO',projectStatus:'EN LÍNEA',focus:'PRESENCIA DIGITAL / CONFIANZA',role:'DISEÑO + DESARROLLO',stack:'HTML / CSS / JAVASCRIPT / PHP'},
      { id:'teppack',number:'03',file:'CASO_03.TEPPACK',category:'SITIO CORPORATIVO',name:'TEPPACK',summary:'Comunicación técnica B2B para empaque industrial.',description:'Sitio corporativo B2B diseñado para presentar soluciones de empaque industrial con una comunicación técnica, clara y orientada al cliente.',tags:['B2B','EMPAQUE INDUSTRIAL','COMUNICACIÓN TÉCNICA'],cta:'ABRIR CASO_03',rowStatus:'EN REVISIÓN',projectStatus:'EN REVISIÓN',focus:'B2B / COMUNICACIÓN TÉCNICA',role:'DISEÑO + DESARROLLO',stack:'HTML / CSS / JAVASCRIPT / PHP'},
      { id:'criador',number:'04',file:'CASO_04.CRIADOR',category:'PRODUCTO DIGITAL',name:'Criador',summary:'Gestión operativa, sanitaria y genealógica en un solo sistema.',description:'Operación, salud, reproducción y genealogía conectadas en un solo sistema para gestionar el criadero.',tags:['OPERACIÓN','REPRODUCCIÓN','GENEALOGÍA'],cta:'ABRIR CASO_04',rowStatus:'EN DESARROLLO',projectStatus:'EN DESARROLLO',focus:'OPERACIÓN / REPRODUCCIÓN',role:'DISEÑO DE PRODUCTO + DESARROLLO',stack:'REACT / NODE.JS'},
    ],
  },
  services: {
    map: 'MAPA DE SERVICIOS / 06 NODOS', eyebrow: '02 / SERVICIOS', label: 'SISTEMA DE SERVICIOS', status: 'ACTIVO', title: ['¿QUÉ','PODEMOS','CONSTRUIR?'], subcopy: ['SISTEMAS DIGITALES QUE','CONECTAN, CONVIERTEN','Y ESCALAN.'],
    items: [
      {case:'01 / WEB',title:'Sitios web profesionales',copy:'Presencia digital clara, moderna y confiable.',benefit:'Mejor presentación y más credibilidad.',chips:['MARCA','CLARIDAD','CONFIANZA']},
      {case:'02 / CONVERSIÓN',title:'Páginas de conversión',copy:'Páginas enfocadas en una sola acción y conversión.',benefit:'Más contactos y campañas más efectivas.',chips:['CONVERSIÓN','ANUNCIOS','CONTENIDO']},
      {case:'03 / COMERCIO',title:'Comercio electrónico',copy:'Tiendas en línea rápidas, claras y listas para vender.',benefit:'Mejor experiencia de compra y más ventas.',chips:['TIENDA','PAGO','CATÁLOGO']},
      {case:'04 / REDISEÑO',title:'Rediseño web',copy:'Replanteo visual y estratégico de sitios existentes.',benefit:'Moderniza tu marca y mejora resultados.',chips:['EXPERIENCIA','RENOVACIÓN','MEJORA']},
      {case:'05 / PRODUCTO',title:'Desarrollo a medida',copy:'Soluciones construidas según tu proceso o necesidad real.',benefit:'Un sistema que se adapta a tu negocio.',chips:['A MEDIDA','SISTEMA','ESCALA']},
      {case:'06 / SOPORTE',title:'Mantenimiento y evolución',copy:'Soporte, actualizaciones y mejoras continuas.',benefit:'Tu sitio sigue vivo, cuidado y optimizado.',chips:['SOPORTE','ACTUALIZACIONES','CONTINUIDAD']},
    ],
    focus:'ENFOQUE', focusItems:'ESTRATEGIA · DISEÑO · DESARROLLO · SOPORTE', ready:'LISTO', cta:['LISTO PARA CONSTRUIR','TU PRÓXIMO PROYECTO'],
  },
  process: { eyebrow:'03 / PROCESO', title:['NO EMPIEZO CON PÍXELES.','EMPIEZO CON EL PROBLEMA.'], aria:'Proceso de trabajo', steps:[['ENTENDER','negocio + usuarios'],['ESTRUCTURAR','contenido + experiencia'],['DISEÑAR','claridad + interacción'],['CONSTRUIR','código + rendimiento'],['LANZAR','Y EVOLUCIONAR']] },
  about: { eyebrow:'05 / SOBRE MÍ', title:['DISEÑO, DESARROLLO','Y CONSTRUYO','SOLUCIONES DIGITALES.'], copy:'Desarrollo sitios web y productos digitales a medida, combinando diseño, estructura y código para resolver necesidades reales de negocio.', capabilities:[['INTERFAZ','Interfaces claras, adaptables y enfocadas en la experiencia.'],['PRODUCTO DIGITAL','Flujos y sistemas diseñados alrededor del proceso real.'],['DESARROLLO','Implementación, integraciones y evolución continua.']], closing:'DISEÑO + CÓDIGO +', closingAccent:'NEGOCIO REAL.', closingCopy:'Construyo soluciones útiles, claras y preparadas para funcionar en contextos reales.', photoAlt:'Juanita Escobar, diseñadora y desarrolladora web', micro:'PENSAMIENTO SISTÉMICO', microCopy:'Base en Biología', microStrong:['APLICADO AL','PRODUCTO DIGITAL'] },
  stack: { eyebrow:'06 / TECNOLOGÍAS', title:'Tecnologías con las que construyo', copy:'Herramientas que uso para diseñar, desarrollar y llevar productos digitales a producción.', aria:'Tecnologías de trabajo', technologies:['FIGMA','REACT','JAVASCRIPT','NODE.JS','PHP','PYTHON','POSTGRESQL','SUPABASE','GIT','DOCKER'] },
  contact: { eyebrow:'07 / CONTACTO', meta:'CONTACTO DIRECTO · COLOMBIA', title:'¿TIENES UNA IDEA?', action:'HAGÁMOSLA REALIDAD.', copy:'Cuéntame qué necesitas. Abrimos una conversación directa por WhatsApp y vemos cómo convertirlo en una', copyStrong:'solución digital clara, útil y lista para crecer.', channelsAria:'Canales de contacto', linkedin:'LINKEDIN', linkedinAria:'Abrir el LinkedIn de Juanita Escobar', github:'GITHUB', githubAria:'Abrir el GitHub de Juanita Escobar', email:'CORREO', emailAria:'Enviar correo a Juanita Escobar', unconfigured:'NO CONFIGURADO', whatsapp:'HABLEMOS AHORA', whatsappAria:'Contactar a Juanita Escobar por WhatsApp', direct:'Conversación directa', available:'DISPONIBLE', talk:'HABLEMOS', availability:'DISPONIBLE PARA PROYECTOS · CONVERSACIÓN DIRECTA' },
  footer: { text:'JUANITA ESCOBAR — DESARROLLADORA WEB / COLOMBIA', authorship:'ESTE PORTAFOLIO TAMBIÉN ES PARTE DE MI TRABAJO.', signature:'Diseñado y desarrollado por Juanita Escobar · 2026', copyright:'© 2026', whatsapp:'HABLEMOS POR\nWHATSAPP', whatsappAria:'Hablar con Juanita por WhatsApp' },
  modal: { eyebrow:'HABLEMOS / CONTACTO DIRECTO', title:'Cuéntame tu proyecto', description:'Déjame lo esencial. Al continuar, abriremos una conversación por WhatsApp para hablar directamente y resolver tus preguntas.', close:'Cerrar formulario', flow:['01 CONTEXTO','02 WHATSAPP','03 CONVERSAMOS'], name:'TU NOMBRE', namePlaceholder:'¿Cómo te llamas?', company:'EMPRESA O PROYECTO', optional:'OPCIONAL', companyPlaceholder:'Nombre de tu empresa, marca o idea', needs:'¿QUÉ NECESITAS?', types:['SITIO WEB','COMERCIO ELECTRÓNICO','PRODUCTO DIGITAL','REDISEÑO','NO ESTOY SEGURO/A'], message:'CUÉNTAME EN POCAS PALABRAS', messagePlaceholder:'¿Qué quieres construir, mejorar o resolver?', direct:'RESPUESTA DIRECTA', whatsapp:'WhatsApp · Conversación 1:1', noForms:'Sin formularios largos · Sin intermediarios', continue:'CONTINUAR EN WHATSAPP', trust:'Abriremos WhatsApp con tu mensaje preparado. Podrás revisarlo antes de enviarlo.', errors:{name:'Cuéntame cómo te llamas.',type:'Selecciona una opción.',message:'Cuéntame brevemente qué necesitas.'}, whatsappMessage:{hello:'Hola Juanita, soy',interest:'Estoy interesado/a en:',company:'Empresa/proyecto:',intro:'Quiero contarte:',closing:'Vi tu portafolio y me gustaría conversar contigo sobre este proyecto.'} },
}

export default es
