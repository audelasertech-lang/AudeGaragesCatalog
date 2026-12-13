import type { Dict } from '../index';

/** Català — interfície completa. Contingut editorial llarg: francès per defecte. Es recomana revisió per un parlant nadiu. */
const ca: Dict = {
  quick: {
    mapTitle: "Mapa",
    mapHint: "Els tallers al mapa",
    contact: "El vostre telèfon o correu",
    message: "Missatge (què cal afegir o corregir)",
    send: "Envia",
    byEmail: "Envia per correu",
    photo: "Una foto? Envieu-la a",
    sending: "S'està enviant…",
    sent: "Gràcies, la sol·licitud s'ha enviat.",
    failed: "No s'ha pogut enviar. Premeu «Envia per correu».",
    mailto: "S'obre el correu: només cal enviar el missatge.",
  },
  tools: {
    claim: "És el meu taller / corregir",
    claimIntro: "Comproveu les dades ja emplenades, completeu-les i envieu la sol·licitud. La fitxa bàsica és gratuïta.",
    onlyVerified: "Només fitxes verificades amb telèfon",
    map: "Mostra el mapa",
    mapHide: "Amaga el mapa",
    nearMe: "A prop meu",
    locating: "S'està cercant la vostra ubicació…",
    geoDenied: "Accés a la ubicació denegat. Autoritzeu-lo al navegador.",
    geoFailed: "Ubicació no disponible de moment.",
    sorted: "Ordenats del més proper al més llunyà (en línia recta).",
    km: "≈ {n} km",
    you: "Sou aquí",
    mapNote: "Taronja: verificat amb telèfon. Blau: per confirmar. Posicions del registre oficial, de vegades aproximades.",
  },
  common: {
    region: "Occitània, França",
    tagline: "El directori de tallers i serveis de l'automòbil de l'Aude (11)",
    description: "Trobeu un taller o un servei de l'automòbil a l'Aude: filtreu per municipi, servei o nom i contacteu directament amb el taller.",
    skip: 'Salta al contingut',
    demoStrong: 'Versió de demostració:',
    demoText: 'els tallers mostrats són fictius i no corresponen a cap empresa real.',
    demoChip: 'Fitxa fictícia',
    demoChipLong: 'Fitxa fictícia de demostració',
    home: 'Inici',
    breadcrumb: 'Camí de navegació',
    seeGarage: 'Veure la fitxa',
    seeGarageOf: 'Veure la fitxa de {name}',
    call: 'Trucar',
    callOf: 'Trucar a {name} al {phone}',
    website: 'Lloc web',
    websiteOf: 'Lloc web de {name} (pestanya nova)',
    directions: 'Com arribar-hi',
    newTab: '(pestanya nova)',
    garageCount: { one: '{n} taller', other: '{n} tallers' },
    adLabel: 'Publicitat — espai disponible',
    adAria: 'Publicitat',
    imagePlaceholder: 'Foto no disponible',
    legalFrOnly: 'Aquesta pàgina legal només està disponible en francès.',
  },
  navigation: { favorites: "Tallers preferits", close: "Tanca el menú", main: 'Navegació principal', garages: 'Tallers', communes: 'Municipis', services: 'Serveis', professionals: 'Professionals', addGarage: 'Afegir un taller', menu: 'Menú', language: 'Llengua', darkMode: 'Mode fosc', logoLabel: 'Garage Aude — inici' },
  panels: { complete: "Fitxes completes", favTitle: "Tallers preferits", favHint: "Les vostres fitxes desades", topHint: "Les fitxes més completes", },
  search: { heroWhere: "Municipi, codi postal o nom", heroService: "Servei o tipus de feina", heroName: "Nom del taller (opcional)", heroWherePh: "Ex. Carcassonne, 11000…", headerPh: "Municipi, codi postal o nom…", label: 'Cercar un taller', where: 'Municipi o codi postal', wherePh: 'Ex. Carcassonne o 11000', service: 'Servei', allServices: 'Tots els serveis', name: 'Nom del taller', namePh: 'Ex. nom del taller', submit: 'Cercar' },
  homepage: {
    kicker: "Aude (11) · Occitània · França",
    title: "Trobeu el vostre taller a l'Aude.",
    subtitle: "Un directori local de tallers i serveis de l'automòbil per trobar el professional adequat a prop vostre.",
    communesTitle: 'Explorar per municipi',
    communesAll: 'Tots els municipis',
    servicesTitle: 'Explorar per servei',
    recentTitle: 'Consultats recentment',
    recentClear: "Esborrar l'historial",
    recentHint: 'Desat només al vostre navegador.',
    recommendedTitle: 'Al directori',
    recommendedNote: "Les fitxes «Patrocinat» i «Destacat» estan assenyalades; l'ordre no reflecteix cap recomanació.",
    seeAll: 'Veure tots els tallers',
    honestTitle: 'Un directori honest',
    honest1: 'Cap opinió ni valoració inventada: només mostrem informació de contacte i de serveis.',
    honest2: "Cada fitxa indica la seva font i la data de l'última verificació.",
    honest3: 'Els espais de pagament sempre estan assenyalats i separats dels resultats naturals.',
    honest4: "Sou propietari d'un taller? [[Afegiu o corregiu la vostra fitxa]], gratuïtament.",
    adText: 'El vostre taller aquí: fitxa ampliada o espai patrocinat, ben assenyalat.',
    adCta: 'Descobrir les ofertes per a professionals',
  },
  listing: { sponsored: 'Patrocinat', featured: 'Destacat' },
  catalog: {
    metaTitle: "Tallers de l'Aude",
    metaDesc: "Directori de tallers de l'Aude: filtreu per municipi, servei o nom i contacteu directament amb el taller.",
    h1: "Tallers de l'Aude",
    intro: "Filtreu el directori per nom, municipi, codi postal o servei. Els resultats s'actualitzen a mesura que escriviu.",
    countAll: { one: '{n} taller', other: '{n} tallers' },
    countMatch: { one: '{n} taller que coincideix amb la cerca', other: '{n} tallers que coincideixen amb la cerca' },
    reset: 'Restablir els filtres',
    emptyTitle: 'Cap taller coincideix',
    emptyText: 'Proveu un altre municipi o servei, o [[proposeu afegir un taller]] que encara no coneixem.',
    noscript: 'El filtratge requereix JavaScript. Sense, es mostra la llista completa a dalt; també podeu explorar [[els municipis]] o [[els serveis]].',
    adText: "Espai patrocinat disponible per als tallers de l'Aude.",
    adCta: 'Mostrar el meu taller aquí',
  },
  garage: {
    metaTitle: '{name} — taller a {city}',
    metaDesc: '{name}, taller a {city} ({postal}): {services}. Dades de contacte i serveis.',
    callPhone: 'Trucar al {phone}',
    noPhone: 'Número de telèfon encara no indicat. [[El coneixeu? Proposeu una correcció.]]',
    servicesTitle: 'Serveis oferts',
    hoursTitle: 'Horaris',
    hoursNone: "Horaris no indicats: truqueu al taller abans de desplaçar-vos.",
    hoursUnknown: 'No indicat',
    hoursClosed: 'Tancat',
    reliabilityTitle: 'Fiabilitat de la informació',
    asideLabel: 'Informació sobre la fitxa',
    source: 'Font:',
    verified: 'Última verificació:',
    error: 'Un error? [[Proposeu una correcció]].',
    others: 'Altres tallers a {city}',
    cardServices: 'Serveis oferts',
photoCredit: 'Foto: {credit}',
    days: { lun: 'Dilluns', mar: 'Dimarts', mer: 'Dimecres', jeu: 'Dijous', ven: 'Divendres', sam: 'Dissabte', dim: 'Diumenge' },
  },
  communes: {
    indexTitle: "Tallers per municipi a l'Aude",
    indexMeta: "Exploreu els tallers de l'Aude municipi per municipi: Carcassonne, Narbonne, Castelnaudary, Limoux i més.",
    indexH1: 'Tallers per municipi',
    indexIntro: 'Només es mostren els municipis amb almenys un taller al directori.',
    pageTitle: 'Tallers a {name} ({postal})',
    pageMeta: '{count} a {name}, Aude: serveis, adreces i contactes. {tagline}.',
    h1: 'Tallers a {name}',
    listed: { one: '{n} taller registrat', other: '{n} tallers registrats' },
    servicesIn: 'Serveis disponibles a {name}',
    others: 'Altres municipis',
    missing: 'Falta un taller de {name}? [[Proposeu-lo]].',
  },
  svc: {
    indexTitle: "Serveis de l'automòbil a l'Aude",
    indexMeta: "Manteniment, pneumàtics, frens, diagnosi, carrosseria… trobeu un taller de l'Aude segons el servei que necessiteu.",
    indexH1: "Serveis de l'automòbil",
    indexIntro: "Cada pàgina explica breument el servei, les preguntes que cal fer i enumera els tallers que l'ofereixen.",
    pageTitle: "{name} a l'Aude: tallers i consells",
    pageMeta: "{short}. Tallers de l'Aude que ofereixen aquest servei: {n}. Consells i preguntes abans de reservar.",
    h1: "{name} a l'Aude",
    tipsTitle: 'Bons hàbits',
    questionsTitle: 'Preguntes per al taller',
    disclaimer: 'Informació general, no contractual: seguiu sempre les recomanacions del fabricant i el pressupost del taller.',
    offering: { one: '{n} taller ofereix aquest servei', other: '{n} tallers ofereixen aquest servei' },
    byCommune: 'Per municipi',
  },
  forms: {
    optional: 'opcional', requiredNote: '* camps obligatoris', errRequired: 'Aquest camp és obligatori.', errFormat: 'Format no vàlid.',
    fixErrors: "Corregiu els camps assenyalats abans d'enviar.", sentOk: "Gràcies, el vostre missatge s'ha enviat.",
    mailto: "S'obre l'aplicació de correu amb el missatge emplenat: reviseu-lo i envieu-lo.",
    notConnected: "Formulari no connectat (versió de demostració). La vostra informació no s'ha enviat.",
    failed: "L'enviament ha fallat. Torneu-ho a provar d'aquí a un moment.", honeypot: 'No omplir', yourName: 'El vostre nom', yourEmail: 'El vostre correu electrònic',
    addMeta: "Proposeu afegir un taller de l'Aude o corregir una fitxa existent. Gratuït i sense compromís.",
    addTitle: 'Afegir o corregir un taller',
    addIntro: 'El registre d\'una fitxa bàsica és gratuït. Només publiquem informació exacta: abans de la publicació es pot demanar una verificació. Comuniqueu només les dades de contacte professionals del taller.',
    request: 'La vostra sol·licitud', requestAdd: 'Afegir un taller', requestFix: 'Corregir una fitxa existent', garageName: 'Nom del taller', address: 'Adreça',
    commune: 'Municipi', choose: 'Trieu…', otherCommune: "Un altre municipi de l'Aude", postal: 'Codi postal', phone: 'Telèfon del taller', site: 'Lloc web del taller',
    siteHint: 'Comença per https://', services: 'Serveis oferts', notes: 'Precisions o correcció a fer', notesHint: 'Horaris, particularitats… només fets que pugueu confirmar.',
    replyTitle: 'Per respondre-us',
    consentAdd: "Accepto que aquesta informació s'utilitzi per tramitar la meva sol·licitud, tal com es descriu a la [[política de privadesa]].",
    noMarketing: "No es farà cap captació comercial a partir d'aquest formulari sense el vostre consentiment diferenciat.",
    submitAdd: 'Enviar la proposta',
    contactMeta: "Contacteu amb l'equip de Garage Aude: una pregunta, un error per assenyalar o un projecte de col·laboració.",
    contactTitle: 'Contacte',
    contactIntro: 'Una pregunta, un error per assenyalar, un projecte de col·laboració? Escriviu-nos. Per afegir o corregir un taller, feu servir [[el formulari específic]].',
    emailLabel: 'Correu electrònic:', message: 'El vostre missatge',
    consentContact: "Accepto que aquesta informació s'utilitzi per respondre la meva sol·licitud (vegeu la [[política de privadesa]]).",
    submitContact: 'Enviar',
    subjectAdd: "Proposta de fitxa de taller",
    subjectContact: "Contacte Garage Aude",
  },
  footer: {
    about: "Directori independent de tallers i serveis de l'automòbil del departament de l'Aude ({code}), a {region}.",
    info: 'Informació', addFix: 'Afegir o corregir un taller', ads: 'Publicitat i col·laboradors', contact: 'Contacte', legal: 'Avís legal', privacy: 'Política de privadesa',
    copyright: '© {year} OMD STUDIO — Garage Aude. Els espais «Patrocinat» i «Destacat» sempre estan assenyalats; no constitueixen cap recomanació.',
  },
  notFound: { title: 'Pàgina no trobada', text: "Aquesta pàgina no existeix o s'ha mogut." },
  pro: {
  "metaTitle": "Publicitat i col·laboradors",
  "metaDesc": "Ofertes per als tallers de l’Aude: fitxa gratuïta, fitxa ampliada, espai patrocinat i continguts de comunicació redactats amb l’ajuda de la IA.",
  "h1": "Tallers: sigueu visibles, amb total transparència",
  "intro": "Garage Aude és un directori útil abans que un suport publicitari. L’alta bàsica continua sent gratuïta; s’estudien opcions de pagament per finançar el lloc. Sempre estaran assenyalades als visitants.",
  "tier1Tag": "Gratuït",
  "tier1Name": "Fitxa gratuïta",
  "tier1Items": [
    "Nom, adreça, població, serveis",
    "Telèfon i lloc web si ho desitgeu",
    "Font i data de verificació visibles"
  ],
  "tier2Tag": "Destacat",
  "tier2Name": "Fitxa ampliada",
  "tier2Items": [
    "Fitxa destacada, assenyalada com a «Destacat»",
    "Descripció i informació addicional validades amb vós",
    "Visible entre els resultats, sense amagar els altres tallers"
  ],
  "tier3Tag": "Patrocinat",
  "tier3Name": "Espai patrocinat",
  "tier3Items": [
    "Espai mostrat al capdavant de la llista, assenyalat com a «Patrocinat»",
    "Separat dels resultats naturals, mai presentat com una opinió",
    "Pàgines de població o de servei específiques, segons disponibilitat"
  ],
  "pricing": "**Tarifes:** encara no publicades; es presenten a petició, abans de qualsevol compromís. En aquest lloc no es cobra cap pagament. No prometem trànsit, trucades ni una posició concreta als cercadors.",
  "aiTitle": "Continguts de comunicació per al vostre taller",
  "aiText": "A més, preparem un servei diferent del directori: continguts redactats amb l’ajuda de la IA per a la vostra comunicació — publicacions per a xarxes socials, anuncis d’ofertes de temporada, bàners, textos o minilloc web.",
  "aiPoints": [
    "**Les vostres dades, no les nostres:** només la informació i les ofertes que ens confirmeu.",
    "**Res inventat:** sense falses promocions, falses opinions ni promeses no verificades.",
    "**Vós valideu:** cada contingut és una proposta, publicada només amb el vostre acord.",
    "**Sense vincle obligatori** amb la vostra fitxa del directori."
  ],
  "ctaTitle": "Parlem del vostre taller",
  "ctaText": "Escriviu-nos per conèixer les ofertes disponibles. No fem prospecció mitjançant enviaments automatitzats.",
  "ctaContact": "Contactar",
  "ctaAdd": "Afegir la meva fitxa gratuïta"
},
  content: {
  "services": {
    "entretien-revision": {
      "name": "Manteniment i revisió",
      "short": "Revisió segons el llibre de manteniment del fabricant"
    },
    "vidange": {
      "name": "Canvi d’oli i filtres",
      "short": "Oli del motor i filtres segons les recomanacions"
    },
    "pneumatiques": {
      "name": "Pneumàtics i alineació",
      "short": "Muntatge, equilibratge, alineació"
    },
    "freinage": {
      "name": "Frens",
      "short": "Pastilles, discos, líquid de frens"
    },
    "diagnostic": {
      "name": "Diagnosi electrònica",
      "short": "Lectura de codis d’avaria, testimonis"
    },
    "climatisation": {
      "name": "Aire condicionat",
      "short": "Control, recàrrega, filtre de l’habitacle"
    },
    "carrosserie": {
      "name": "Carrosseria i pintura",
      "short": "Reparació de cops, pintura, parabrisa"
    },
    "distribution-embrayage": {
      "name": "Distribució i embragatge",
      "short": "Corretja o cadena de distribució, embragatge"
    },
    "batterie-electricite": {
      "name": "Bateria i electricitat",
      "short": "Arrencada, bateria, alternador, il·luminació"
    }
  },
  "communes": {
    "carcassonne": {
      "tagline": "Prefectura de l’Aude, als peus de la Ciutat medieval"
    },
    "narbonne": {
      "tagline": "Ciutat del litoral de l’Aude, entre el canal de la Robina i la Mediterrània"
    },
    "castelnaudary": {
      "tagline": "Capital del Lauragués, al Canal del Migdia"
    },
    "limoux": {
      "tagline": "Porta de l’Alta Vall de l’Aude"
    },
    "lezignan-corbieres": {
      "tagline": "Al cor de les Corberes i el seu vinyar"
    },
    "quillan": {
      "tagline": "Alta Vall de l’Aude, als peus dels Pirineus audencs"
    }
  }
},
};
export default ca;
