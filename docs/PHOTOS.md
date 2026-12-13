# Photos des garages

La fiche et la carte affichent une photo **seulement si un fichier existe** ; sinon, un emplacement neutre est utilisé.

## Ajouter une photo à la main (le plus simple)
1. Préparer l'image : format paysage 2:1 (ex. 1200 × 600 px), WebP ou JPG, moins de 200 Ko.
2. La nommer exactement comme le `slug` de la fiche : `public/garages/<slug>.webp` (le slug est dans l'URL : `/garages/<slug>/`).
3. Déposer le fichier dans le dépôt GitHub : dossier `public/garages/` → *Add file → Upload files* → Commit. Le site se reconstruit seul (1–2 min).
4. (Recommandé) Indiquer l'auteur / l'autorisation dans la donnée du garage pour afficher le crédit sous la photo :
   `image: { src: '/garages/<slug>.webp', credit: 'Nom du garage', license: 'Autorisation du garage', alt: 'Façade du garage …' }`

## Règles de droits (obligatoires)
- Seulement des photos : fournies ou autorisées par le garage, prises par nous, ou sous licence libre (Wikimedia Commons CC0 / CC BY / CC BY-SA avec crédit).
- Jamais : Google Maps / Street View, Facebook, Instagram, Pages Jaunes, annuaires concurrents, banques d'images sans licence.
- Pas de personnes identifiables ni de plaques lisibles ; ne pas laisser croire à un partenariat avec une marque.
- Les photos « candidates » du fichier de collecte (`photoCandidate`) ne sont **jamais affichées** : elles servent à demander l'autorisation ou à télécharger une image libre.

## Photos reçues par le formulaire « Ajouter un garage »
Le garage envoie sa photo par courriel à l'adresse affichée sous le formulaire ; demander dans la réponse la confirmation qu'il détient les droits.
Pour la publier : enregistrer l'image sous `public/garages/<slug>.webp` (ou .jpg), renseigner le crédit (`photoCredit`) et conserver le courriel comme preuve de l'accord.
