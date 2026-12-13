import type { Dict } from '../index';

/** Italiano — interfaccia completa. Contenuti editoriali lunghi: francese per impostazione predefinita. Si consiglia la revisione di un madrelingua. */
const it: Dict = {
  quick: {
    mapTitle: "Mappa",
    mapHint: "Le officine sulla mappa",
    contact: "Il vostro telefono o e-mail",
    message: "Messaggio (cosa aggiungere o correggere)",
    send: "Invia",
    byEmail: "Invia per e-mail",
    photo: "Una foto? Inviatela a",
    sending: "Invio in corso…",
    sent: "Grazie, la richiesta è stata inviata.",
    failed: "Invio non riuscito. Toccate «Invia per e-mail».",
    mailto: "Si apre la posta: resta solo da inviare il messaggio.",
  },
  tools: {
    claim: "È la mia officina / correggi",
    claimIntro: "Controllate i dati precompilati, completateli e inviate la richiesta. La scheda base è gratuita.",
    onlyVerified: "Solo schede verificate con telefono",
    map: "Mostra mappa",
    mapHide: "Nascondi mappa",
    nearMe: "Vicino a me",
    locating: "Ricerca della posizione…",
    geoDenied: "Accesso alla posizione negato. Autorizzatelo nel browser.",
    geoFailed: "Posizione non disponibile al momento.",
    sorted: "Ordinate dalla più vicina alla più lontana (in linea d'aria).",
    km: "≈ {n} km",
    you: "Siete qui",
    mapNote: "Arancione: verificata con telefono. Blu: da confermare. Posizioni dal registro ufficiale, talvolta approssimative.",
  },
  common: {
    region: "Occitania, Francia",
    tagline: "L'elenco delle officine e dei servizi auto del dipartimento dell'Aude (11)",
    description: "Trova un'officina o un servizio auto nell'Aude: filtra per comune, servizio o nome e contatta direttamente l'officina.",
    skip: 'Vai al contenuto',
    demoStrong: 'Versione dimostrativa:',
    demoText: 'le officine mostrate sono fittizie e non corrispondono ad alcuna azienda reale.',
    demoChip: 'Scheda fittizia',
    demoChipLong: 'Scheda fittizia di dimostrazione',
    home: 'Home',
    breadcrumb: 'Percorso di navigazione',
    seeGarage: 'Vedi la scheda',
    seeGarageOf: 'Vedi la scheda di {name}',
    call: 'Chiama',
    callOf: 'Chiama {name} al {phone}',
    website: 'Sito web',
    websiteOf: 'Sito web di {name} (nuova scheda)',
    directions: 'Indicazioni',
    newTab: '(nuova scheda)',
    garageCount: { one: '{n} officina', other: '{n} officine' },
    adLabel: 'Pubblicità — spazio disponibile',
    adAria: 'Pubblicità',
    imagePlaceholder: 'Foto non disponibile',
    legalFrOnly: 'Questa pagina legale è disponibile solo in francese.',
  },
  navigation: { favorites: "Officine preferite", close: "Chiudi menu", main: 'Navigazione principale', garages: 'Officine', communes: 'Comuni', services: 'Servizi', professionals: 'Per i professionisti', addGarage: "Aggiungi un'officina", menu: 'Menu', language: 'Lingua', darkMode: 'Modalità scura', logoLabel: 'Garage Aude — home' },
  panels: { complete: "Schede complete", favTitle: "Officine preferite", favHint: "Le schede salvate", topHint: "Le schede più complete", },
  search: { heroWhere: "Comune, CAP o nome", heroService: "Servizio o tipo di intervento", heroName: "Nome dell'officina (facoltativo)", heroWherePh: "Es. Carcassonne, 11000…", headerPh: "Comune, CAP o nome…", label: "Cerca un'officina", where: 'Comune o codice postale', wherePh: 'Es. Carcassonne o 11000', service: 'Servizio', allServices: 'Tutti i servizi', name: "Nome dell'officina", namePh: "Es. nome dell'officina", submit: 'Cerca' },
  homepage: {
    kicker: "Aude (11) · Occitania · Francia",
    title: "Trova la tua officina nell'Aude.",
    subtitle: 'Un elenco locale di officine e servizi auto per trovare il professionista giusto vicino a te.',
    communesTitle: 'Sfoglia per comune',
    communesAll: 'Tutti i comuni',
    servicesTitle: 'Sfoglia per servizio',
    recentTitle: 'Visti di recente',
    recentClear: 'Cancella la cronologia',
    recentHint: 'Salvato solo nel tuo browser.',
    recommendedTitle: "Nell'elenco",
    recommendedNote: "Le schede «Sponsorizzato» e «In evidenza» sono segnalate; l'ordine non indica una raccomandazione.",
    seeAll: 'Vedi tutte le officine',
    honestTitle: 'Un elenco onesto',
    honest1: 'Nessuna recensione o valutazione inventata: mostriamo solo informazioni di contatto e di servizio.',
    honest2: "Ogni scheda indica la fonte e la data dell'ultima verifica.",
    honest3: 'Gli spazi a pagamento sono sempre segnalati e distinti dai risultati naturali.',
    honest4: "Gestisci un'officina? [[Aggiungi o correggi la tua scheda]], gratuitamente.",
    adText: 'La tua officina qui: scheda arricchita o spazio sponsorizzato, chiaramente segnalato.',
    adCta: 'Scopri le offerte per i professionisti',
  },
  listing: { sponsored: 'Sponsorizzato', featured: 'In evidenza' },
  catalog: {
    metaTitle: "Officine dell'Aude",
    metaDesc: "Elenco delle officine dell'Aude: filtra per comune, servizio o nome e contatta direttamente l'officina.",
    h1: "Officine dell'Aude",
    intro: "Filtra l'elenco per nome, comune, codice postale o servizio. I risultati si aggiornano mentre scrivi.",
    countAll: { one: '{n} officina', other: '{n} officine' },
    countMatch: { one: '{n} officina corrispondente alla ricerca', other: '{n} officine corrispondenti alla ricerca' },
    reset: 'Reimposta i filtri',
    emptyTitle: 'Nessuna officina corrisponde',
    emptyText: "Prova un altro comune o servizio, oppure [[proponi l'aggiunta di un'officina]] che non conosciamo ancora.",
    noscript: 'Il filtro richiede JavaScript. Senza, qui sopra è mostrato l\'elenco completo; puoi anche sfogliare [[i comuni]] o [[i servizi]].',
    adText: "Spazio sponsorizzato disponibile per le officine dell'Aude.",
    adCta: 'Mostra la mia officina qui',
  },
  garage: {
    metaTitle: '{name} — officina a {city}',
    metaDesc: '{name}, officina a {city} ({postal}): {services}. Contatti e servizi.',
    callPhone: 'Chiama il {phone}',
    noPhone: 'Numero di telefono non ancora indicato. [[Lo conosci? Proponi una correzione.]]',
    servicesTitle: 'Servizi offerti',
    hoursTitle: 'Orari',
    hoursNone: "Orari non indicati: chiama l'officina prima di recarti.",
    hoursUnknown: 'Non indicato',
    hoursClosed: 'Chiuso',
    reliabilityTitle: "Affidabilità dell'informazione",
    asideLabel: 'Informazioni sulla scheda',
    source: 'Fonte:',
    verified: 'Ultima verifica:',
    error: 'Un errore? [[Proponi una correzione]].',
    others: 'Altre officine a {city}',
    cardServices: 'Servizi offerti',
photoCredit: 'Foto: {credit}',
    days: { lun: 'Lunedì', mar: 'Martedì', mer: 'Mercoledì', jeu: 'Giovedì', ven: 'Venerdì', sam: 'Sabato', dim: 'Domenica' },
  },
  communes: {
    indexTitle: "Officine per comune nell'Aude",
    indexMeta: "Sfoglia le officine dell'Aude comune per comune: Carcassonne, Narbonne, Castelnaudary, Limoux e altri.",
    indexH1: 'Officine per comune',
    indexIntro: "Sono elencati solo i comuni con almeno un'officina nell'elenco.",
    pageTitle: 'Officine a {name} ({postal})',
    pageMeta: '{count} a {name}, Aude: servizi, indirizzi e contatti. {tagline}.',
    h1: 'Officine a {name}',
    listed: { one: '{n} officina censita', other: '{n} officine censite' },
    servicesIn: 'Servizi disponibili a {name}',
    others: 'Altri comuni',
    missing: "Manca un'officina di {name}? [[Proponila]].",
  },
  svc: {
    indexTitle: "Servizi auto nell'Aude",
    indexMeta: "Manutenzione, pneumatici, freni, diagnosi, carrozzeria… trova un'officina dell'Aude per il servizio di cui hai bisogno.",
    indexH1: 'Servizi auto',
    indexIntro: "Ogni pagina spiega in breve il servizio, le domande da porre e elenca le officine che lo offrono.",
    pageTitle: "{name} nell'Aude: officine e consigli",
    pageMeta: "{short}. Officine dell'Aude che offrono questo servizio: {n}. Consigli e domande prima di prenotare.",
    h1: "{name} nell'Aude",
    tipsTitle: 'Buone abitudini',
    questionsTitle: "Domande da porre all'officina",
    disclaimer: "Informazioni generali, non contrattuali: segui sempre le indicazioni del costruttore e il preventivo dell'officina.",
    offering: { one: '{n} officina offre questo servizio', other: '{n} officine offrono questo servizio' },
    byCommune: 'Per comune',
  },
  forms: {
    optional: 'facoltativo', requiredNote: '* campi obbligatori', errRequired: 'Questo campo è obbligatorio.', errFormat: 'Formato non valido.',
    fixErrors: 'Correggi i campi segnalati prima di inviare.', sentOk: 'Grazie, il tuo messaggio è stato inviato.',
    mailto: 'Si apre la tua app di posta con il messaggio precompilato: controllalo e invialo.',
    notConnected: 'Modulo non collegato (versione dimostrativa). Le tue informazioni non sono state inviate.',
    failed: 'Invio non riuscito. Riprova tra un momento.', honeypot: 'Non compilare', yourName: 'Il tuo nome', yourEmail: 'La tua e-mail',
    addMeta: "Proponi l'aggiunta di un'officina dell'Aude o la correzione di una scheda esistente. Gratuito e senza impegno.",
    addTitle: "Aggiungere o correggere un'officina",
    addIntro: "L'iscrizione di una scheda di base è gratuita. Pubblichiamo solo informazioni esatte: prima della pubblicazione può essere richiesta una verifica. Comunica solo i recapiti professionali dell'officina.",
    request: 'La tua richiesta', requestAdd: "Aggiungere un'officina", requestFix: 'Correggere una scheda esistente', garageName: "Nome dell'officina", address: 'Indirizzo',
    commune: 'Comune', choose: 'Scegli…', otherCommune: "Altro comune dell'Aude", postal: 'Codice postale', phone: "Telefono dell'officina", site: "Sito web dell'officina",
    siteHint: 'Inizia con https://', services: 'Servizi offerti', notes: 'Precisazioni o correzione da apportare', notesHint: 'Orari, particolarità… solo fatti che puoi confermare.',
    replyTitle: 'Per risponderti',
    consentAdd: "Accetto che queste informazioni siano utilizzate per elaborare la mia richiesta, come descritto nell'[[informativa sulla privacy]].",
    noMarketing: 'Nessuna sollecitazione commerciale sarà effettuata sulla base di questo modulo senza un tuo consenso distinto.',
    submitAdd: 'Invia la proposta',
    contactMeta: 'Contatta il team di Garage Aude: una domanda, la segnalazione di un errore o un progetto di partnership.',
    contactTitle: 'Contatti',
    contactIntro: "Una domanda, un errore da segnalare, un progetto di partnership? Scrivici. Per aggiungere o correggere un'officina usa invece [[il modulo dedicato]].",
    emailLabel: 'E-mail:', message: 'Il tuo messaggio',
    consentContact: "Accetto che queste informazioni siano utilizzate per rispondere alla mia richiesta (vedi l'[[informativa sulla privacy]]).",
    submitContact: 'Invia',
    subjectAdd: "Proposta di scheda officina",
    subjectContact: "Contatto Garage Aude",
  },
  footer: {
    about: "Elenco indipendente delle officine e dei servizi auto del dipartimento dell'Aude ({code}), in {region}.",
    info: 'Informazioni', addFix: "Aggiungere o correggere un'officina", ads: 'Pubblicità e partner', contact: 'Contatti', legal: 'Note legali', privacy: 'Informativa sulla privacy',
    copyright: '© {year} OMD STUDIO — Garage Aude. Gli spazi «Sponsorizzato» e «In evidenza» sono sempre segnalati; non costituiscono una raccomandazione.',
  },
  notFound: { title: 'Pagina non trovata', text: 'Questa pagina non esiste o è stata spostata.' },
  pro: {
  "metaTitle": "Pubblicità e partner",
  "metaDesc": "Offerte per le officine dell’Aude: scheda gratuita, scheda arricchita, posizione sponsorizzata e contenuti di comunicazione redatti con l’aiuto dell’IA.",
  "h1": "Officine: siate visibili, in piena trasparenza",
  "intro": "Garage Aude è prima di tutto un elenco utile e solo dopo un supporto pubblicitario. L’iscrizione di base resta gratuita; sono allo studio opzioni a pagamento per finanziare il sito. Saranno sempre segnalate ai visitatori.",
  "tier1Tag": "Gratuito",
  "tier1Name": "Scheda gratuita",
  "tier1Items": [
    "Nome, indirizzo, comune, servizi",
    "Telefono e sito web, se lo desiderate",
    "Fonte e data di verifica visibili"
  ],
  "tier2Tag": "In evidenza",
  "tier2Name": "Scheda arricchita",
  "tier2Items": [
    "Scheda in evidenza, segnalata come «In evidenza»",
    "Descrizione e informazioni aggiuntive concordate con voi",
    "Visibile tra i risultati, senza nascondere le altre officine"
  ],
  "tier3Tag": "Sponsorizzato",
  "tier3Name": "Posizione sponsorizzata",
  "tier3Items": [
    "Posizione in testa all’elenco, segnalata come «Sponsorizzato»",
    "Distinta dai risultati naturali, mai presentata come una recensione",
    "Pagine di comune o di servizio mirate, secondo disponibilità"
  ],
  "pricing": "**Tariffe:** non ancora pubblicate; presentate su richiesta, prima di qualsiasi impegno. Su questo sito non viene riscosso alcun pagamento. Non promettiamo traffico, telefonate né un posizionamento particolare sui motori di ricerca.",
  "aiTitle": "Contenuti di comunicazione per la vostra officina",
  "aiText": "Inoltre stiamo preparando un servizio distinto dall’elenco: contenuti redatti con l’aiuto dell’IA per la vostra comunicazione — post per i social, annunci di offerte stagionali, banner, testi o mini-sito.",
  "aiPoints": [
    "**I vostri fatti, non i nostri:** solo le informazioni e le offerte che ci confermate.",
    "**Niente di inventato:** nessuna falsa promozione, falsa recensione o promessa non verificata.",
    "**Siete voi a validare:** ogni contenuto è una proposta, pubblicata solo con il vostro consenso.",
    "**Nessun obbligo di collegamento** con la vostra scheda nell’elenco."
  ],
  "ctaTitle": "Parliamo della vostra officina",
  "ctaText": "Scriveteci per conoscere le offerte disponibili. Non facciamo promozione tramite invii automatizzati.",
  "ctaContact": "Contattarci",
  "ctaAdd": "Aggiungere la mia scheda gratuita"
},
  content: {
  "services": {
    "entretien-revision": {
      "name": "Manutenzione e tagliando",
      "short": "Tagliando secondo il libretto di manutenzione del costruttore"
    },
    "vidange": {
      "name": "Cambio olio e filtri",
      "short": "Olio motore e filtri secondo le raccomandazioni"
    },
    "pneumatiques": {
      "name": "Pneumatici e convergenza",
      "short": "Montaggio, equilibratura, convergenza"
    },
    "freinage": {
      "name": "Freni",
      "short": "Pastiglie, dischi, liquido dei freni"
    },
    "diagnostic": {
      "name": "Diagnosi elettronica",
      "short": "Lettura dei codici di errore, spie"
    },
    "climatisation": {
      "name": "Climatizzatore",
      "short": "Controllo, ricarica, filtro abitacolo"
    },
    "carrosserie": {
      "name": "Carrozzeria e verniciatura",
      "short": "Riparazione di urti, verniciatura, parabrezza"
    },
    "distribution-embrayage": {
      "name": "Distribuzione e frizione",
      "short": "Cinghia o catena di distribuzione, frizione"
    },
    "batterie-electricite": {
      "name": "Batteria e impianto elettrico",
      "short": "Avviamento, batteria, alternatore, illuminazione"
    }
  },
  "communes": {
    "carcassonne": {
      "tagline": "Capoluogo dell’Aude, ai piedi della Cité medievale"
    },
    "narbonne": {
      "tagline": "Città del litorale dell’Aude, tra il canale della Robine e il Mediterraneo"
    },
    "castelnaudary": {
      "tagline": "Capitale del Lauragais, sul Canal du Midi"
    },
    "limoux": {
      "tagline": "Porta dell’Alta Valle dell’Aude"
    },
    "lezignan-corbieres": {
      "tagline": "Nel cuore delle Corbières e dei suoi vigneti"
    },
    "quillan": {
      "tagline": "Alta Valle dell’Aude, ai piedi dei Pirenei audesi"
    }
  }
},
};
export default it;
