import type { Dict } from '../index';

/** Español — interfaz completa. Contenido editorial largo (servicios, municipios, página de profesionales, textos legales): francés por defecto. Revisión por hablante nativo recomendada. */
const es: Dict = {
  quick: {
    mapTitle: "Mapa",
    mapHint: "Los talleres en el mapa",
    contact: "Su teléfono o correo",
    message: "Mensaje (qué añadir o corregir)",
    send: "Enviar",
    byEmail: "Enviar por correo",
    photo: "¿Una foto? Envíela a",
    sending: "Enviando…",
    sent: "Gracias, su solicitud se ha enviado.",
    failed: "No se pudo enviar. Pulse «Enviar por correo».",
    mailto: "Se abre su correo: solo falta enviar el mensaje.",
  },
  tools: {
    claim: "Es mi taller / corregir",
    claimIntro: "Compruebe los datos ya rellenados, complételos y envíe su solicitud. La ficha básica es gratuita.",
    onlyVerified: "Solo fichas verificadas con teléfono",
    map: "Ver mapa",
    mapHide: "Ocultar mapa",
    nearMe: "Cerca de mí",
    locating: "Buscando su ubicación…",
    geoDenied: "Acceso a la ubicación denegado. Autorícelo en el navegador.",
    geoFailed: "Ubicación no disponible por ahora.",
    sorted: "Ordenados del más cercano al más lejano (en línea recta).",
    km: "≈ {n} km",
    you: "Usted está aquí",
    mapNote: "Naranja: verificado con teléfono. Azul: por confirmar. Posiciones del registro oficial, a veces aproximadas.",
  },
  common: {
    region: "Occitania, Francia",
    tagline: 'El directorio de talleres y servicios del automóvil del Aude (11)',
    description: 'Encuentre un taller o un servicio del automóvil en el Aude: filtre por localidad, servicio o nombre y contacte directamente con el taller.',
    skip: 'Saltar al contenido',
    demoStrong: 'Versión de demostración:',
    demoText: 'los talleres mostrados son ficticios y no corresponden a ninguna empresa real.',
    demoChip: 'Ficha ficticia',
    demoChipLong: 'Ficha ficticia de demostración',
    home: 'Inicio',
    breadcrumb: 'Ruta de navegación',
    seeGarage: 'Ver la ficha',
    seeGarageOf: 'Ver la ficha de {name}',
    call: 'Llamar',
    callOf: 'Llamar a {name} al {phone}',
    website: 'Sitio web',
    websiteOf: 'Sitio web de {name} (nueva pestaña)',
    directions: 'Cómo llegar',
    newTab: '(nueva pestaña)',
    garageCount: { one: '{n} taller', other: '{n} talleres' },
    adLabel: 'Publicidad — espacio disponible',
    adAria: 'Publicidad',
    imagePlaceholder: 'Foto no disponible',
    legalFrOnly: 'Esta página legal solo está disponible en francés.',
  },
  navigation: { favorites: "Talleres favoritos", close: "Cerrar menú", main: 'Navegación principal', garages: 'Talleres', communes: 'Localidades', services: 'Servicios', professionals: 'Profesionales', addGarage: 'Añadir un taller', menu: 'Menú', language: 'Idioma', darkMode: 'Modo oscuro', logoLabel: 'Garage Aude — inicio' },
  panels: { complete: "Fichas completas", favTitle: "Talleres favoritos", favHint: "Sus fichas guardadas", topHint: "Las fichas más completas", },
  search: { heroWhere: "Municipio, código postal o nombre", heroService: "Servicio o tipo de trabajo", heroName: "Nombre del taller (opcional)", heroWherePh: "Ej. Carcassonne, 11000…", headerPh: "Municipio, código postal o nombre…", label: 'Buscar un taller', where: 'Localidad o código postal', wherePh: 'Ej. Carcassonne u 11000', service: 'Servicio', allServices: 'Todos los servicios', name: 'Nombre del taller', namePh: 'Ej. nombre del taller', submit: 'Buscar' },
  homepage: {
    kicker: "Aude (11) · Occitania · Francia",
    title: 'Encuentre su taller en el Aude.',
    subtitle: 'Un directorio local de talleres y servicios del automóvil para encontrar al profesional adecuado cerca de usted.',
    communesTitle: 'Explorar por localidad',
    communesAll: 'Todas las localidades',
    servicesTitle: 'Explorar por servicio',
    recentTitle: 'Vistos recientemente',
    recentClear: 'Borrar el historial',
    recentHint: 'Guardado solo en su navegador.',
    recommendedTitle: 'En el directorio',
    recommendedNote: 'Las fichas «Patrocinado» y «Destacado» están señaladas; el orden no refleja ninguna recomendación.',
    seeAll: 'Ver todos los talleres',
    honestTitle: 'Un directorio honesto',
    honest1: 'Ninguna opinión ni valoración inventada: solo mostramos información de contacto y de servicios.',
    honest2: 'Cada ficha indica su fuente y la fecha de su última verificación.',
    honest3: 'Los espacios de pago siempre están señalados y separados de los resultados naturales.',
    honest4: '¿Es usted propietario de un taller? [[Añada o corrija su ficha]], gratis.',
    adText: 'Su taller aquí: ficha ampliada o espacio patrocinado, claramente señalado.',
    adCta: 'Descubrir las ofertas para profesionales',
  },
  listing: { sponsored: 'Patrocinado', featured: 'Destacado' },
  catalog: {
    metaTitle: 'Talleres del Aude',
    metaDesc: 'Directorio de talleres del Aude: filtre por localidad, servicio o nombre y contacte directamente con el taller.',
    h1: 'Talleres del Aude',
    intro: 'Filtre el directorio por nombre, localidad, código postal o servicio. Los resultados se actualizan al instante.',
    countAll: { one: '{n} taller', other: '{n} talleres' },
    countMatch: { one: '{n} taller que coincide con su búsqueda', other: '{n} talleres que coinciden con su búsqueda' },
    reset: 'Restablecer los filtros',
    emptyTitle: 'Ningún taller coincide',
    emptyText: 'Pruebe otra localidad u otro servicio, o [[proponga añadir un taller]] que aún no conocemos.',
    noscript: 'El filtrado requiere JavaScript. Sin él se muestra la lista completa arriba; también puede explorar [[las localidades]] o [[los servicios]].',
    adText: 'Espacio patrocinado disponible para los talleres del Aude.',
    adCta: 'Mostrar mi taller aquí',
  },
  garage: {
    metaTitle: '{name} — taller en {city}',
    metaDesc: '{name}, taller en {city} ({postal}): {services}. Datos de contacto y servicios.',
    callPhone: 'Llamar al {phone}',
    noPhone: 'Número de teléfono aún no indicado. [[¿Lo conoce? Proponga una corrección.]]',
    servicesTitle: 'Servicios ofrecidos',
    hoursTitle: 'Horarios',
    hoursNone: 'Horarios no indicados: llame al taller antes de desplazarse.',
    hoursUnknown: 'No indicado',
    hoursClosed: 'Cerrado',
    reliabilityTitle: 'Fiabilidad de la información',
    asideLabel: 'Información sobre la ficha',
    source: 'Fuente:',
    verified: 'Última verificación:',
    error: '¿Un error? [[Proponga una corrección]].',
    others: 'Otros talleres en {city}',
    cardServices: 'Servicios ofrecidos',
photoCredit: 'Foto: {credit}',
    days: { lun: 'Lunes', mar: 'Martes', mer: 'Miércoles', jeu: 'Jueves', ven: 'Viernes', sam: 'Sábado', dim: 'Domingo' },
  },
  communes: {
    indexTitle: 'Talleres por localidad en el Aude',
    indexMeta: 'Explore los talleres del Aude localidad por localidad: Carcassonne, Narbonne, Castelnaudary, Limoux y más.',
    indexH1: 'Talleres por localidad',
    indexIntro: 'Solo se muestran las localidades con al menos un taller en el directorio.',
    pageTitle: 'Talleres en {name} ({postal})',
    pageMeta: '{count} en {name}, Aude: servicios, direcciones y contactos. {tagline}.',
    h1: 'Talleres en {name}',
    listed: { one: '{n} taller registrado', other: '{n} talleres registrados' },
    servicesIn: 'Servicios disponibles en {name}',
    others: 'Otras localidades',
    missing: '¿Falta un taller de {name}? [[Proponga añadirlo]].',
  },
  svc: {
    indexTitle: 'Servicios del automóvil en el Aude',
    indexMeta: 'Mantenimiento, neumáticos, frenos, diagnóstico, carrocería… encuentre un taller del Aude según el servicio que necesite.',
    indexH1: 'Servicios del automóvil',
    indexIntro: 'Cada página explica brevemente el servicio, las preguntas que conviene hacer y enumera los talleres que lo ofrecen.',
    pageTitle: '{name} en el Aude: talleres y consejos',
    pageMeta: '{short}. Talleres del Aude que ofrecen este servicio: {n}. Consejos y preguntas antes de reservar.',
    h1: '{name} en el Aude',
    tipsTitle: 'Buenos hábitos',
    questionsTitle: 'Preguntas para el taller',
    disclaimer: 'Información general, no contractual: siga siempre las recomendaciones de su fabricante y el presupuesto del taller.',
    offering: { one: '{n} taller ofrece este servicio', other: '{n} talleres ofrecen este servicio' },
    byCommune: 'Por localidad',
  },
  forms: {
    optional: 'opcional', requiredNote: '* campos obligatorios', errRequired: 'Este campo es obligatorio.', errFormat: 'Formato no válido.',
    fixErrors: 'Corrija los campos señalados antes de enviar.', sentOk: 'Gracias, su mensaje ha sido enviado.',
    mailto: 'Se abre su aplicación de correo con el mensaje rellenado: revíselo y envíelo.',
    notConnected: 'Formulario no conectado (versión de demostración). Su información no se ha enviado.',
    failed: 'El envío ha fallado. Inténtelo de nuevo en un momento.', honeypot: 'No rellenar', yourName: 'Su nombre', yourEmail: 'Su correo electrónico',
    addMeta: 'Proponga añadir un taller del Aude o corregir una ficha existente. Gratis y sin compromiso.',
    addTitle: 'Añadir o corregir un taller',
    addIntro: 'El alta de una ficha básica es gratuita. Solo publicamos información exacta: antes de la publicación puede solicitarse una verificación. Comunique únicamente los datos de contacto profesionales del taller.',
    request: 'Su solicitud', requestAdd: 'Añadir un taller', requestFix: 'Corregir una ficha existente', garageName: 'Nombre del taller', address: 'Dirección',
    commune: 'Localidad', choose: 'Elegir…', otherCommune: 'Otra localidad del Aude', postal: 'Código postal', phone: 'Teléfono del taller', site: 'Sitio web del taller',
    siteHint: 'Empieza por https://', services: 'Servicios ofrecidos', notes: 'Precisiones o corrección que hacer', notesHint: 'Horarios, particularidades… solo hechos que pueda confirmar.',
    replyTitle: 'Para responderle',
    consentAdd: 'Acepto que esta información se utilice para tramitar mi solicitud, tal como se describe en la [[política de privacidad]].',
    noMarketing: 'No se realizará ninguna prospección comercial a partir de este formulario sin su consentimiento aparte.',
    submitAdd: 'Enviar la propuesta',
    contactMeta: 'Contacte con el equipo de Garage Aude: una pregunta, un error que señalar o un proyecto de colaboración.',
    contactTitle: 'Contacto',
    contactIntro: '¿Una pregunta, un error que señalar, un proyecto de colaboración? Escríbanos. Para añadir o corregir un taller, utilice [[el formulario específico]].',
    emailLabel: 'Correo electrónico:', message: 'Su mensaje',
    consentContact: 'Acepto que esta información se utilice para responder a mi solicitud (véase la [[política de privacidad]]).',
    submitContact: 'Enviar',
    subjectAdd: "Propuesta de ficha de taller",
    subjectContact: "Contacto Garage Aude",
  },
  footer: {
    about: 'Directorio independiente de talleres y servicios del automóvil del departamento del Aude ({code}), en {region}.',
    info: 'Información', addFix: 'Añadir o corregir un taller', ads: 'Publicidad y colaboradores', contact: 'Contacto', legal: 'Aviso legal', privacy: 'Política de privacidad',
    copyright: '© {year} OMD STUDIO — Garage Aude. Los espacios «Patrocinado» y «Destacado» siempre están señalados; no constituyen una recomendación.',
  },
  notFound: { title: 'Página no encontrada', text: 'Esta página no existe o se ha movido.' },
  pro: {
  "metaTitle": "Publicidad y colaboradores",
  "metaDesc": "Ofertas para los talleres del Aude: ficha gratuita, ficha ampliada, espacio patrocinado y contenidos de comunicación redactados con ayuda de la IA.",
  "h1": "Talleres: sean visibles, con total transparencia",
  "intro": "Garage Aude es un directorio útil antes que un soporte publicitario. El alta básica sigue siendo gratuita; se estudian opciones de pago para financiar el sitio. Siempre estarán señaladas a los visitantes.",
  "tier1Tag": "Gratis",
  "tier1Name": "Ficha gratuita",
  "tier1Items": [
    "Nombre, dirección, localidad, servicios",
    "Teléfono y sitio web si lo desea",
    "Fuente y fecha de verificación visibles"
  ],
  "tier2Tag": "Destacado",
  "tier2Name": "Ficha ampliada",
  "tier2Items": [
    "Ficha destacada, señalada como «Destacado»",
    "Descripción e información adicional validadas con usted",
    "Visible entre los resultados, sin ocultar a los demás talleres"
  ],
  "tier3Tag": "Patrocinado",
  "tier3Name": "Espacio patrocinado",
  "tier3Items": [
    "Espacio mostrado al principio de la lista, señalado como «Patrocinado»",
    "Separado de los resultados naturales, nunca presentado como una opinión",
    "Páginas de localidad o de servicio específicas, según disponibilidad"
  ],
  "pricing": "**Tarifas:** aún no publicadas; se presentan bajo petición, antes de cualquier compromiso. En este sitio no se cobra ningún pago. No prometemos tráfico, llamadas ni una posición concreta en los buscadores.",
  "aiTitle": "Contenidos de comunicación para su taller",
  "aiText": "Además, preparamos un servicio distinto del directorio: contenidos redactados con ayuda de la IA para su comunicación — publicaciones para redes sociales, anuncios de ofertas de temporada, banners, textos o minisitio.",
  "aiPoints": [
    "**Sus datos, no los nuestros:** solo la información y las ofertas que usted nos confirme.",
    "**Nada inventado:** sin falsas promociones, falsas opiniones ni promesas no verificadas.",
    "**Usted valida:** cada contenido es una propuesta, publicada solo con su acuerdo.",
    "**Sin vínculo obligatorio** con su ficha del directorio."
  ],
  "ctaTitle": "Hablemos de su taller",
  "ctaText": "Escríbanos para conocer las ofertas disponibles. No hacemos prospección mediante envíos automatizados.",
  "ctaContact": "Contactar",
  "ctaAdd": "Añadir mi ficha gratuita"
},
  content: {
  "services": {
    "entretien-revision": {
      "name": "Mantenimiento y revisión",
      "short": "Revisión según el libro de mantenimiento del fabricante"
    },
    "vidange": {
      "name": "Cambio de aceite y filtros",
      "short": "Aceite del motor y filtros según las recomendaciones"
    },
    "pneumatiques": {
      "name": "Neumáticos y alineación",
      "short": "Montaje, equilibrado, alineación"
    },
    "freinage": {
      "name": "Frenos",
      "short": "Pastillas, discos, líquido de frenos"
    },
    "diagnostic": {
      "name": "Diagnóstico electrónico",
      "short": "Lectura de códigos de avería, testigos"
    },
    "climatisation": {
      "name": "Aire acondicionado",
      "short": "Control, recarga, filtro de habitáculo"
    },
    "carrosserie": {
      "name": "Carrocería y pintura",
      "short": "Reparación de golpes, pintura, parabrisas"
    },
    "distribution-embrayage": {
      "name": "Distribución y embrague",
      "short": "Correa o cadena de distribución, embrague"
    },
    "batterie-electricite": {
      "name": "Batería y electricidad",
      "short": "Arranque, batería, alternador, iluminación"
    }
  },
  "communes": {
    "carcassonne": {
      "tagline": "Prefectura del Aude, a los pies de la Ciudad medieval"
    },
    "narbonne": {
      "tagline": "Ciudad del litoral audense, entre el canal de la Robine y el Mediterráneo"
    },
    "castelnaudary": {
      "tagline": "Capital del Lauragais, junto al Canal del Midi"
    },
    "limoux": {
      "tagline": "Puerta del Alto Valle del Aude"
    },
    "lezignan-corbieres": {
      "tagline": "En el corazón de las Corbières y su viñedo"
    },
    "quillan": {
      "tagline": "Alto Valle del Aude, a los pies de los Pirineos audenses"
    }
  }
},
};
export default es;
