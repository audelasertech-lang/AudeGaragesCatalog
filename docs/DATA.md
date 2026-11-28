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
