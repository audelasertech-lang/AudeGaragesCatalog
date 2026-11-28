import type { Service } from '../types/garage';

export const services: Service[] = [
  {
    slug: 'entretien-revision',
    name: 'Entretien et révision',
    short: "Révision selon le carnet d'entretien du constructeur",
    intro:
      "La révision regroupe les contrôles et remplacements périodiques prévus par le constructeur de votre véhicule : filtres, niveaux, points de sécurité. Le carnet d'entretien indique les échéances en kilomètres et en durée.",
    tips: [
      "Suivez l'échéancier du carnet d'entretien de votre véhicule plutôt qu'une règle générale.",
      "Demandez un devis ou un ordre de réparation écrit avant le début des travaux.",
      "Conservez les factures : elles documentent l'historique d'entretien du véhicule.",
    ],
    questions: [
      "Quelles opérations comprend exactement la révision proposée ?",
      "Les pièces utilisées sont-elles d'origine ou d'équivalence, et que précise la facture ?",
      "Quel délai prévoyez-vous pour l'immobilisation du véhicule ?",
    ],
  },
  {
    slug: 'vidange',
    name: 'Vidange et filtres',
    short: "Huile moteur et filtres selon les préconisations",
    intro:
      "La vidange remplace l'huile moteur et le filtre à huile. Le type d'huile et la fréquence dépendent du moteur : ils sont précisés par le constructeur.",
    tips: [
      "Vérifiez la référence d'huile préconisée dans le carnet ou la notice.",
      "Profitez de la vidange pour demander l'état des autres filtres (air, habitacle, carburant).",
      "Un niveau d'huile qui baisse entre deux vidanges mérite d'être signalé à l'atelier.",
    ],
    questions: [
      "Quelle huile (viscosité, norme) allez-vous utiliser pour mon moteur ?",
      "Quels filtres sont remplacés dans cette prestation ?",
    ],
  },
  {
    slug: 'pneumatiques',
    name: 'Pneumatiques et géométrie',
    short: 'Montage, équilibrage, parallélisme',
    intro:
      "Les pneus sont le seul contact entre la voiture et la route. Montage, équilibrage et réglage du parallélisme influencent l'adhérence, la tenue de route et l'usure.",
    tips: [
      "La profondeur minimale légale des sculptures est de 1,6 mm : contrôlez-la régulièrement.",
      "Vérifiez la pression à froid, au moins une fois par mois et avant un long trajet.",
      "Une usure irrégulière peut signaler un défaut de géométrie : faites-la contrôler.",
    ],
    questions: [
      "Le prix annoncé inclut-il montage, équilibrage et valve ?",
      "Proposez-vous la conservation ou la reprise des pneus usagés ?",
    ],
  },
  {
    slug: 'freinage',
    name: 'Freinage',
    short: 'Plaquettes, disques, liquide de frein',
    intro:
      "Le freinage est un organe de sécurité. Bruit métallique, vibrations dans la pédale ou allongement de la distance de freinage sont des signes à ne pas ignorer.",
    tips: [
      "Faites contrôler les freins dès l'apparition d'un bruit anormal ou d'une pédale spongieuse.",
      "Le liquide de frein se renouvelle selon l'échéance indiquée par le constructeur.",
      "Demandez à voir les pièces remplacées si vous souhaitez comprendre l'intervention.",
    ],
    questions: [
      "Quelles pièces sont à remplacer et lesquelles peuvent attendre ?",
      "Un essai routier est-il prévu après l'intervention ?",
    ],
  },
  {
    slug: 'diagnostic',
    name: 'Diagnostic électronique',
    short: 'Lecture des codes défaut, voyants',
    intro:
      "Quand un voyant s'allume au tableau de bord, le diagnostic électronique lit les codes défaut mémorisés par le calculateur. Il oriente la recherche de panne, mais ne remplace pas l'analyse d'un mécanicien.",
    tips: [
      "Notez les circonstances d'apparition du voyant (à froid, en côte, après un plein…).",
      "Un voyant rouge impose généralement de s'arrêter en sécurité : consultez la notice.",
      "Demandez une copie des codes relevés.",
    ],
    questions: [
      "Le diagnostic est-il facturé séparément, et déduit-il la réparation ?",
      "Disposez-vous de l'outil adapté à la marque de mon véhicule ?",
    ],
  },
  {
    slug: 'climatisation',
    name: 'Climatisation',
    short: 'Contrôle, recharge, filtre d’habitacle',
    intro:
      "Avec les étés chauds du Sud, une climatisation qui souffle moins frais ou qui sent mauvais se remarque vite. L'entretien porte sur le circuit, le gaz et le filtre d'habitacle.",
    tips: [
      "Changez régulièrement le filtre d'habitacle : il influence la qualité de l'air et le débit.",
      "Une perte de performance peut venir d'une fuite : demandez une recherche de fuite avant une simple recharge.",
    ],
    questions: [
      "Faites-vous une recherche de fuite avant de recharger ?",
      "Quel fluide frigorigène utilise mon véhicule ?",
    ],
  },
  {
    slug: 'carrosserie',
    name: 'Carrosserie et peinture',
    short: 'Réparation de chocs, peinture, pare-brise',
    intro:
      "La carrosserie couvre la réparation des chocs, la peinture et, selon les ateliers, le remplacement de vitrage. L'assurance intervient souvent : renseignez-vous sur la prise en charge avant d'engager les travaux.",
    tips: [
      "En France, l'assuré peut choisir librement son réparateur.",
      "Demandez un devis détaillé, et photographiez les dommages avant l'intervention.",
      "Vérifiez avec votre assureur les démarches (constat, expertise éventuelle).",
    ],
    questions: [
      "Prenez-vous en charge les démarches avec mon assurance ?",
      "Quel est le délai d'immobilisation estimé ?",
    ],
  },
  {
    slug: 'distribution-embrayage',
    name: 'Distribution et embrayage',
    short: 'Courroie ou chaîne de distribution, embrayage',
    intro:
      "La distribution synchronise le moteur ; l'embrayage transmet la puissance à la boîte. Ces interventions, souvent plus importantes, suivent des intervalles précis donnés par le constructeur.",
    tips: [
      "Ne repoussez pas une échéance de distribution : une rupture peut endommager gravement le moteur.",
      "Demandez si le kit comprend la pompe à eau et les galets, selon le moteur.",
    ],
    questions: [
      "Quel kit proposez-vous pour mon moteur et que comprend-il ?",
      "Quelle garantie s'applique aux pièces et à la main-d'œuvre ?",
    ],
  },
  {
    slug: 'batterie-electricite',
    name: 'Batterie et électricité',
    short: 'Démarrage, batterie, alternateur, éclairage',
    intro:
      "Démarrage difficile, voyants de charge ou éclairage faible : la batterie, l'alternateur et le démarreur sont les premiers suspects. Un test rapide permet souvent de trancher.",
    tips: [
      "Une batterie fatigue surtout lors des premiers froids ou après une longue immobilisation.",
      "Pour un véhicule hybride ou électrique, demandez si l'atelier est habilité à intervenir sur la haute tension.",
    ],
    questions: [
      "Pouvez-vous tester la batterie et l'alternateur avant tout remplacement ?",
      "Travaillez-vous sur les véhicules hybrides ou électriques ?",
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
