import type { Commune } from '../types/garage';
import generated from './communes.generated.json';

/** Communes rédigées à la main (texte éditorial). */
const curated: Commune[] = [
  {
    slug: 'carcassonne',
    name: 'Carcassonne',
    postalCodes: ['11000'],
    tagline: "Préfecture de l'Aude, au pied de la Cité médiévale",
    intro:
      "Carcassonne est la préfecture de l'Aude et son principal pôle urbain. Le centre ancien et ses abords sont très fréquentés en saison touristique : pour un entretien ou une réparation, mieux vaut prendre rendez-vous à l'avance et demander un créneau précis.",
  },
  {
    slug: 'narbonne',
    name: 'Narbonne',
    postalCodes: ['11100'],
    tagline: 'Ville du littoral audois, entre canal de la Robine et Méditerranée',
    intro:
      "Narbonne est une sous-préfecture proche du littoral méditerranéen. Les véhicules qui font la navette entre la ville et les stations balnéaires subissent des conditions particulières (chaleur, trajets courts, sel en bord de mer) : pensez à en parler à l'atelier lors de la révision.",
  },
  {
    slug: 'castelnaudary',
    name: 'Castelnaudary',
    postalCodes: ['11400'],
    tagline: "Capitale du Lauragais, sur le canal du Midi",
    intro:
      "Castelnaudary se situe dans le Lauragais, à l'ouest du département, sur l'axe entre Toulouse et Carcassonne. Si vous faites de longs trajets réguliers, l'entretien préventif (pneus, freins, niveaux) est un bon réflexe avant de prendre la route.",
  },
  {
    slug: 'limoux',
    name: 'Limoux',
    postalCodes: ['11300'],
    tagline: "Porte de la Haute Vallée de l'Aude",
    intro:
      "Limoux ouvre la Haute Vallée de l'Aude, vers Quillan et les Pyrénées audoises. Les routes de montagne sollicitent particulièrement freins et pneus : un contrôle avant les déplacements en altitude est utile.",
  },
  {
    slug: 'lezignan-corbieres',
    name: 'Lézignan-Corbières',
    postalCodes: ['11200'],
    tagline: 'Au cœur des Corbières et de son vignoble',
    intro:
      "Lézignan-Corbières est un bourg important des Corbières, entre Carcassonne et Narbonne. Beaucoup d'usagers y utilisent leur véhicule quotidiennement pour rejoindre ces deux villes : un suivi régulier limite les mauvaises surprises.",
  },
  {
    slug: 'quillan',
    name: 'Quillan',
    postalCodes: ['11500'],
    tagline: "Haute Vallée de l'Aude, au pied des Pyrénées audoises",
    intro:
      "Quillan est la ville principale du sud-ouest du département, dans la Haute Vallée de l'Aude. Les garages y sont moins nombreux qu'en plaine : appelez avant de vous déplacer pour confirmer la disponibilité d'une pièce ou d'un créneau.",
  },
];

const curatedSlugs = new Set(curated.map((c) => c.slug));
/** Communes générées depuis les données importées : nom officiel et code postal seulement, pas de texte inventé. */
const auto: Commune[] = (generated as { slug: string; name: string; postalCodes: string[] }[])
  .filter((c) => !curatedSlugs.has(c.slug))
  .map((c) => ({ ...c, tagline: `Aude (11) · ${c.postalCodes.join(', ')}`, intro: '' }));

export const communes: Commune[] = [...curated, ...auto];

export const communeBySlug = (slug: string) => communes.find((c) => c.slug === slug);
