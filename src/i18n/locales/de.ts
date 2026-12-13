import type { Dict } from '../index';

/** Deutsch — vollständige Oberfläche. Lange redaktionelle Inhalte: standardmäßig Französisch. Prüfung durch Muttersprachler empfohlen. */
const de: Dict = {
  quick: {
    mapTitle: "Karte",
    mapHint: "Werkstätten auf der Karte",
    contact: "Ihre Telefonnummer oder E-Mail",
    message: "Nachricht (was ergänzt oder korrigiert werden soll)",
    send: "Senden",
    byEmail: "Per E-Mail senden",
    photo: "Ein Foto? Senden Sie es an",
    sending: "Wird gesendet…",
    sent: "Danke, Ihre Anfrage wurde gesendet.",
    failed: "Senden fehlgeschlagen. Tippen Sie auf „Per E-Mail senden“.",
    mailto: "Ihr E-Mail-Programm öffnet sich: nur noch absenden.",
  },
  tools: {
    claim: "Das ist meine Werkstatt / korrigieren",
    claimIntro: "Prüfen und ergänzen Sie die vorausgefüllten Angaben und senden Sie Ihre Anfrage. Der Basiseintrag ist kostenlos.",
    onlyVerified: "Nur geprüfte Einträge mit Telefonnummer",
    map: "Karte anzeigen",
    mapHide: "Karte ausblenden",
    nearMe: "In meiner Nähe",
    locating: "Standort wird ermittelt…",
    geoDenied: "Standortzugriff abgelehnt. Bitte im Browser erlauben.",
    geoFailed: "Standort derzeit nicht verfügbar.",
    sorted: "Von nah nach fern sortiert (Luftlinie).",
    km: "≈ {n} km",
    you: "Sie sind hier",
    mapNote: "Orange: geprüft mit Telefon. Blau: noch zu bestätigen. Positionen aus dem amtlichen Register, teils ungefähr.",
  },
  common: {
    region: "Okzitanien, Frankreich",
    tagline: 'Das Verzeichnis der Werkstätten und Autoservices im Département Aude (11)',
    description: 'Finden Sie eine Werkstatt oder einen Autoservice im Aude: Filtern Sie nach Gemeinde, Leistung oder Name und kontaktieren Sie die Werkstatt direkt.',
    skip: 'Zum Inhalt springen',
    demoStrong: 'Demoversion:',
    demoText: 'Die angezeigten Werkstätten sind fiktiv und entsprechen keinem realen Unternehmen.',
    demoChip: 'Fiktiver Eintrag',
    demoChipLong: 'Fiktiver Demo-Eintrag',
    home: 'Startseite',
    breadcrumb: 'Brotkrumennavigation',
    seeGarage: 'Eintrag ansehen',
    seeGarageOf: 'Eintrag von {name} ansehen',
    call: 'Anrufen',
    callOf: '{name} unter {phone} anrufen',
    website: 'Website',
    websiteOf: 'Website von {name} (neuer Tab)',
    directions: 'Route',
    newTab: '(neuer Tab)',
    garageCount: { one: '{n} Werkstatt', other: '{n} Werkstätten' },
    adLabel: 'Werbung — Platz verfügbar',
    adAria: 'Werbung',
    imagePlaceholder: 'Foto nicht verfügbar',
    legalFrOnly: 'Diese rechtliche Seite ist nur auf Französisch verfügbar.',
  },
  navigation: { favorites: "Favoriten", close: "Menü schließen", main: 'Hauptnavigation', garages: 'Werkstätten', communes: 'Gemeinden', services: 'Leistungen', professionals: 'Für Profis', addGarage: 'Werkstatt hinzufügen', menu: 'Menü', language: 'Sprache', darkMode: 'Dunkelmodus', logoLabel: 'Garage Aude — Startseite' },
  panels: { complete: "Vollständige Einträge", favTitle: "Favoriten", favHint: "Ihre gespeicherten Einträge", topHint: "Die ausführlichsten Einträge", },
  search: { heroWhere: "Ort, PLZ oder Name", heroService: "Leistung oder Art des Service", heroName: "Name der Werkstatt (optional)", heroWherePh: "z. B. Carcassonne, 11000…", headerPh: "Ort, PLZ oder Name…", label: 'Werkstatt suchen', where: 'Gemeinde oder Postleitzahl', wherePh: 'z. B. Carcassonne oder 11000', service: 'Leistung', allServices: 'Alle Leistungen', name: 'Name der Werkstatt', namePh: 'z. B. Name der Werkstatt', submit: 'Suchen' },
  homepage: {
    kicker: "Aude (11) · Okzitanien · Frankreich",
    title: 'Finden Sie Ihre Werkstatt im Aude.',
    subtitle: 'Ein lokales Verzeichnis von Werkstätten und Autoservices, um den passenden Profi in Ihrer Nähe zu finden.',
    communesTitle: 'Nach Gemeinde stöbern',
    communesAll: 'Alle Gemeinden',
    servicesTitle: 'Nach Leistung stöbern',
    recentTitle: 'Zuletzt angesehen',
    recentClear: 'Verlauf löschen',
    recentHint: 'Nur in Ihrem Browser gespeichert.',
    recommendedTitle: 'Im Verzeichnis',
    recommendedNote: 'Einträge mit „Gesponsert“ und „Hervorgehoben“ sind gekennzeichnet; die Reihenfolge ist keine Empfehlung.',
    seeAll: 'Alle Werkstätten ansehen',
    honestTitle: 'Ein ehrliches Verzeichnis',
    honest1: 'Keine erfundenen Bewertungen: Wir zeigen nur Kontakt- und Leistungsinformationen.',
    honest2: 'Jeder Eintrag nennt seine Quelle und das Datum der letzten Prüfung.',
    honest3: 'Bezahlte Platzierungen sind immer gekennzeichnet und von den natürlichen Ergebnissen getrennt.',
    honest4: 'Sie betreiben eine Werkstatt? [[Fügen Sie Ihren Eintrag hinzu oder korrigieren Sie ihn]] – kostenlos.',
    adText: 'Ihre Werkstatt hier: erweiterter Eintrag oder gesponserte Platzierung, klar gekennzeichnet.',
    adCta: 'Angebote für Profis entdecken',
  },
  listing: { sponsored: 'Gesponsert', featured: 'Hervorgehoben' },
  catalog: {
    metaTitle: 'Werkstätten im Aude',
    metaDesc: 'Verzeichnis der Werkstätten im Aude: Filtern Sie nach Gemeinde, Leistung oder Name und kontaktieren Sie die Werkstatt direkt.',
    h1: 'Werkstätten im Aude',
    intro: 'Filtern Sie das Verzeichnis nach Name, Gemeinde, Postleitzahl oder Leistung. Die Ergebnisse aktualisieren sich beim Tippen.',
    countAll: { one: '{n} Werkstatt', other: '{n} Werkstätten' },
    countMatch: { one: '{n} Werkstatt passt zu Ihrer Suche', other: '{n} Werkstätten passen zu Ihrer Suche' },
    reset: 'Filter zurücksetzen',
    emptyTitle: 'Keine passende Werkstatt',
    emptyText: 'Versuchen Sie eine andere Gemeinde oder Leistung oder [[schlagen Sie eine Werkstatt vor]], die wir noch nicht kennen.',
    noscript: 'Zum Filtern ist JavaScript nötig. Ohne wird oben die vollständige Liste angezeigt; Sie können auch [[die Gemeinden]] oder [[die Leistungen]] durchsuchen.',
    adText: 'Gesponserte Platzierung für Werkstätten im Aude verfügbar.',
    adCta: 'Meine Werkstatt hier zeigen',
  },
  garage: {
    metaTitle: '{name} — Werkstatt in {city}',
    metaDesc: '{name}, Werkstatt in {city} ({postal}): {services}. Kontaktdaten und Leistungen.',
    callPhone: '{phone} anrufen',
    noPhone: 'Telefonnummer noch nicht angegeben. [[Kennen Sie sie? Schlagen Sie eine Korrektur vor.]]',
    servicesTitle: 'Angebotene Leistungen',
    hoursTitle: 'Öffnungszeiten',
    hoursNone: 'Öffnungszeiten nicht angegeben: Rufen Sie die Werkstatt vor dem Besuch an.',
    hoursUnknown: 'Nicht angegeben',
    hoursClosed: 'Geschlossen',
    reliabilityTitle: 'Verlässlichkeit der Angaben',
    asideLabel: 'Informationen zum Eintrag',
    source: 'Quelle:',
    verified: 'Zuletzt geprüft:',
    error: 'Ein Fehler? [[Korrektur vorschlagen]].',
    others: 'Weitere Werkstätten in {city}',
    cardServices: 'Angebotene Leistungen',
photoCredit: 'Foto: {credit}',
    days: { lun: 'Montag', mar: 'Dienstag', mer: 'Mittwoch', jeu: 'Donnerstag', ven: 'Freitag', sam: 'Samstag', dim: 'Sonntag' },
  },
  communes: {
    indexTitle: 'Werkstätten nach Gemeinde im Aude',
    indexMeta: 'Durchsuchen Sie die Werkstätten im Aude Gemeinde für Gemeinde: Carcassonne, Narbonne, Castelnaudary, Limoux und mehr.',
    indexH1: 'Werkstätten nach Gemeinde',
    indexIntro: 'Es werden nur Gemeinden mit mindestens einer Werkstatt im Verzeichnis aufgeführt.',
    pageTitle: 'Werkstätten in {name} ({postal})',
    pageMeta: '{count} in {name}, Aude: Leistungen, Adressen und Kontakte. {tagline}.',
    h1: 'Werkstätten in {name}',
    listed: { one: '{n} Werkstatt erfasst', other: '{n} Werkstätten erfasst' },
    servicesIn: 'Verfügbare Leistungen in {name}',
    others: 'Weitere Gemeinden',
    missing: 'Fehlt eine Werkstatt aus {name}? [[Schlagen Sie sie vor]].',
  },
  svc: {
    indexTitle: 'Autoservices im Aude',
    indexMeta: 'Wartung, Reifen, Bremsen, Diagnose, Karosserie … finden Sie eine Werkstatt im Aude für die Leistung, die Sie brauchen.',
    indexH1: 'Autoservices',
    indexIntro: 'Jede Seite erklärt die Leistung kurz, nennt die richtigen Fragen und listet die Werkstätten auf, die sie anbieten.',
    pageTitle: '{name} im Aude: Werkstätten und Tipps',
    pageMeta: '{short}. Werkstätten im Aude mit dieser Leistung: {n}. Tipps und Fragen vor der Buchung.',
    h1: '{name} im Aude',
    tipsTitle: 'Gute Gewohnheiten',
    questionsTitle: 'Fragen an die Werkstatt',
    disclaimer: 'Allgemeine, unverbindliche Informationen: Richten Sie sich stets nach den Herstellerempfehlungen und dem Kostenvoranschlag der Werkstatt.',
    offering: { one: '{n} Werkstatt bietet diese Leistung an', other: '{n} Werkstätten bieten diese Leistung an' },
    byCommune: 'Nach Gemeinde',
  },
  forms: {
    optional: 'optional', requiredNote: '* Pflichtfelder', errRequired: 'Dieses Feld ist erforderlich.', errFormat: 'Ungültiges Format.',
    fixErrors: 'Bitte korrigieren Sie die markierten Felder vor dem Absenden.', sentOk: 'Danke, Ihre Nachricht wurde übermittelt.',
    mailto: 'Ihre E-Mail-App öffnet sich mit vorbereiteter Nachricht: Bitte prüfen und absenden.',
    notConnected: 'Formular nicht angebunden (Demoversion). Ihre Angaben wurden nicht gesendet.',
    failed: 'Senden fehlgeschlagen. Bitte versuchen Sie es gleich noch einmal.', honeypot: 'Nicht ausfüllen', yourName: 'Ihr Name', yourEmail: 'Ihre E-Mail',
    addMeta: 'Schlagen Sie vor, eine Werkstatt im Aude hinzuzufügen oder einen bestehenden Eintrag zu korrigieren. Kostenlos und unverbindlich.',
    addTitle: 'Werkstatt hinzufügen oder korrigieren',
    addIntro: 'Ein Basiseintrag ist kostenlos. Wir veröffentlichen nur zutreffende Angaben; vor der Veröffentlichung kann eine Prüfung verlangt werden. Bitte nur die geschäftlichen Kontaktdaten der Werkstatt angeben.',
    request: 'Ihre Anfrage', requestAdd: 'Werkstatt hinzufügen', requestFix: 'Bestehenden Eintrag korrigieren', garageName: 'Name der Werkstatt', address: 'Adresse',
    commune: 'Gemeinde', choose: 'Auswählen …', otherCommune: 'Andere Gemeinde im Aude', postal: 'Postleitzahl', phone: 'Telefon der Werkstatt', site: 'Website der Werkstatt',
    siteHint: 'Beginnt mit https://', services: 'Angebotene Leistungen', notes: 'Details oder Korrektur', notesHint: 'Öffnungszeiten, Besonderheiten … nur Fakten, die Sie bestätigen können.',
    replyTitle: 'Damit wir antworten können',
    consentAdd: 'Ich bin einverstanden, dass diese Angaben zur Bearbeitung meiner Anfrage verwendet werden, wie in der [[Datenschutzerklärung]] beschrieben.',
    noMarketing: 'Auf Grundlage dieses Formulars erfolgt keine Werbeansprache ohne Ihre gesonderte Einwilligung.',
    submitAdd: 'Vorschlag senden',
    contactMeta: 'Kontaktieren Sie das Team von Garage Aude: Frage, Fehlermeldung oder Partnerschaftsprojekt.',
    contactTitle: 'Kontakt',
    contactIntro: 'Eine Frage, ein Fehler, eine Partnerschaftsidee? Schreiben Sie uns. Zum Hinzufügen oder Korrigieren einer Werkstatt nutzen Sie bitte [[das dafür vorgesehene Formular]].',
    emailLabel: 'E-Mail:', message: 'Ihre Nachricht',
    consentContact: 'Ich bin einverstanden, dass diese Angaben zur Beantwortung meiner Anfrage verwendet werden (siehe [[Datenschutzerklärung]]).',
    submitContact: 'Senden',
    subjectAdd: "Vorschlag für einen Werkstatteintrag",
    subjectContact: "Kontakt Garage Aude",
  },
  footer: {
    about: 'Unabhängiges Verzeichnis der Werkstätten und Autoservices im Département Aude ({code}), Region {region}.',
    info: 'Informationen', addFix: 'Werkstatt hinzufügen oder korrigieren', ads: 'Werbung und Partner', contact: 'Kontakt', legal: 'Impressum', privacy: 'Datenschutzerklärung',
    copyright: '© {year} OMD STUDIO — Garage Aude. Platzierungen „Gesponsert“ und „Hervorgehoben“ sind stets gekennzeichnet; sie sind keine Empfehlung.',
  },
  notFound: { title: 'Seite nicht gefunden', text: 'Diese Seite existiert nicht oder wurde verschoben.' },
  pro: {
  "metaTitle": "Werbung und Partner",
  "metaDesc": "Angebote für Werkstätten im Aude: kostenloser Eintrag, erweiterter Eintrag, gesponserte Platzierung und mit KI-Hilfe erstellte Kommunikationsinhalte.",
  "h1": "Werkstätten: Seien Sie sichtbar – in aller Transparenz",
  "intro": "Garage Aude ist zuerst ein nützliches Verzeichnis und erst dann ein Werbeträger. Der Basiseintrag bleibt kostenlos; kostenpflichtige Optionen zur Finanzierung der Website werden geprüft. Sie werden den Besuchern immer deutlich gekennzeichnet.",
  "tier1Tag": "Kostenlos",
  "tier1Name": "Kostenloser Eintrag",
  "tier1Items": [
    "Name, Adresse, Gemeinde, Leistungen",
    "Telefon und Website, wenn Sie möchten",
    "Quelle und Prüfdatum werden angezeigt"
  ],
  "tier2Tag": "Hervorgehoben",
  "tier2Name": "Erweiterter Eintrag",
  "tier2Items": [
    "Hervorgehobener Eintrag, gekennzeichnet als „Hervorgehoben“",
    "Beschreibung und zusätzliche Angaben, mit Ihnen abgestimmt",
    "Sichtbar in den Ergebnissen, ohne andere Werkstätten zu verdrängen"
  ],
  "tier3Tag": "Gesponsert",
  "tier3Name": "Gesponserte Platzierung",
  "tier3Items": [
    "Platzierung am Listenanfang, gekennzeichnet als „Gesponsert“",
    "Klar getrennt von den natürlichen Ergebnissen, nie als Bewertung dargestellt",
    "Gezielte Gemeinde- oder Leistungsseiten, je nach Verfügbarkeit"
  ],
  "pricing": "**Preise:** noch nicht veröffentlicht – auf Anfrage und vor jeder Verpflichtung. Auf dieser Website werden keine Zahlungen eingezogen. Wir versprechen weder Besucher noch Anrufe noch eine bestimmte Platzierung in Suchmaschinen.",
  "aiTitle": "Kommunikationsinhalte für Ihre Werkstatt",
  "aiText": "Ergänzend bereiten wir einen vom Verzeichnis getrennten Service vor: mit KI-Unterstützung erstellte Inhalte für Ihre Kommunikation – Beiträge für soziale Netzwerke, Saisonangebote, Banner, Texte oder eine Mini-Website.",
  "aiPoints": [
    "**Ihre Fakten, nicht unsere:** nur Informationen und Angebote, die Sie uns bestätigen.",
    "**Nichts erfunden:** keine falschen Aktionen, keine falschen Bewertungen, keine ungeprüften Versprechen.",
    "**Sie geben frei:** Jeder Inhalt ist ein Vorschlag und wird nur mit Ihrer Zustimmung veröffentlicht.",
    "**Keine Pflicht** zur Verknüpfung mit Ihrem Verzeichniseintrag."
  ],
  "ctaTitle": "Sprechen wir über Ihre Werkstatt",
  "ctaText": "Schreiben Sie uns, um die verfügbaren Angebote zu erfahren. Wir werben nicht per automatisiertem Versand.",
  "ctaContact": "Kontakt aufnehmen",
  "ctaAdd": "Meinen kostenlosen Eintrag hinzufügen"
},
  content: {
  "services": {
    "entretien-revision": {
      "name": "Wartung und Inspektion",
      "short": "Inspektion nach Serviceheft des Herstellers"
    },
    "vidange": {
      "name": "Ölwechsel und Filter",
      "short": "Motoröl und Filter nach Herstellerempfehlung"
    },
    "pneumatiques": {
      "name": "Reifen und Achsvermessung",
      "short": "Montage, Auswuchten, Spureinstellung"
    },
    "freinage": {
      "name": "Bremsen",
      "short": "Beläge, Scheiben, Bremsflüssigkeit"
    },
    "diagnostic": {
      "name": "Elektronische Diagnose",
      "short": "Auslesen von Fehlercodes, Warnleuchten"
    },
    "climatisation": {
      "name": "Klimaanlage",
      "short": "Prüfung, Befüllung, Innenraumfilter"
    },
    "carrosserie": {
      "name": "Karosserie und Lack",
      "short": "Unfallinstandsetzung, Lackierung, Windschutzscheibe"
    },
    "distribution-embrayage": {
      "name": "Steuerung und Kupplung",
      "short": "Zahnriemen oder Steuerkette, Kupplung"
    },
    "batterie-electricite": {
      "name": "Batterie und Elektrik",
      "short": "Start, Batterie, Lichtmaschine, Beleuchtung"
    }
  },
  "communes": {
    "carcassonne": {
      "tagline": "Präfektur des Départements Aude, zu Füßen der mittelalterlichen Cité"
    },
    "narbonne": {
      "tagline": "Küstenstadt im Aude, zwischen Canal de la Robine und Mittelmeer"
    },
    "castelnaudary": {
      "tagline": "Hauptort des Lauragais am Canal du Midi"
    },
    "limoux": {
      "tagline": "Tor zum oberen Aude-Tal"
    },
    "lezignan-corbieres": {
      "tagline": "Im Herzen der Corbières und ihrer Weinberge"
    },
    "quillan": {
      "tagline": "Oberes Aude-Tal, am Fuß der Pyrenäen des Aude"
    }
  }
},
};
export default de;
