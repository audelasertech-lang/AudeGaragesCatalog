# Ajouter des garages réels

Éditer `src/data/garages.ts`. Le build échoue si une fiche est invalide (id/slug en double, commune ou service inconnu, code postal hors 11xxx, téléphone hors format `0XXXXXXXXX`, date mal formée).

Règles :
- Ne publier que des faits confirmés : déclaration du garage, site officiel, vérification directe.
- Renseigner `source` et `lastVerifiedAt` pour chaque fiche.
- Pas de scraping de Google Maps ni copie de textes, photos ou avis d'annuaires tiers.
- Ne jamais inventer horaires, avis, notes, certifications, prix.
- Données de contact : coordonnées professionnelles uniquement (RGPD/CNIL) ; aucune prospection automatisée.
- Supprimer les fiches `isDemo` avant la mise en ligne : le noindex et le bandeau disparaissent alors automatiquement.
- Une commune absente de `src/data/communes.ts` doit y être ajoutée (avec une intro factuelle) avant d'être utilisée.

## Import en masse (CSV) — seules les lignes dont `status` est vide sont publiées ; `a_verifier` et `exclure` restent dans le CSV

Après chaque import, relancer `node scripts/build-coords.mjs` (positions des fiches sur la carte).
1. Générer le CSV avec le prompt `docs/CHATGPT_DATA_PROMPT.md` ; le placer dans `data/garages_import.csv`.
2. `node scripts/import-garages.mjs` → écrit `src/data/garages.real.json` et affiche les lignes rejetées (avec la raison) et les communes à ajouter dans `src/data/communes.ts`.
3. Dès que `garages.real.json` n'est pas vide, les fiches fictives de démonstration disparaissent (et la bannière « démonstration » avec).
4. Les photos : voir `docs/PHOTOS.md` (jamais publiées automatiquement).
