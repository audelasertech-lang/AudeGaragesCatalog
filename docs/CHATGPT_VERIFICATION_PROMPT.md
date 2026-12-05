# Prompt de vérification — lots de 10 (batch-NNN.csv)

Pourquoi des lots de 10 : une recherche web réelle par ligne, ligne par ligne, donne de meilleurs résultats
que 25 lignes traitées « de mémoire ». Les lots sont triés : les noms qui ressemblent à une entreprise
(garage, auto, carrosserie…) d'abord, les noms de personnes à la fin (souvent sans présence web).

Mode conseillé : ChatGPT avec **recherche web / Deep Research activée**. À coller avec UN fichier `data/batches/batch-NNN.csv`.

---

Tu vérifies 10 garages automobiles de l'Aude (11) pour l'annuaire « Garage Aude ». Le fichier joint donne, par ligne :
siret, name, commune_name, postal_code, address, naf_code (données officielles SIRENE).

## Méthode, pour CHAQUE ligne, l'une après l'autre (ne passe pas à la suivante sans avoir cherché)
1. Lance au moins deux recherches web : « <name> <commune_name> garage » puis « <name> <adresse> » (ou « <siret> »).
2. Si un site web existe, OUVRE-LE (page d'accueil, contact, mentions légales). Les mentions légales doivent concorder avec le nom ou l'adresse de la ligne.
3. Vérifie que c'est bien la même entreprise (même adresse OU même nom + même commune). En cas de doute : ne rien reprendre.
4. Relève uniquement ce qui est ÉCRIT sur le site officiel du garage (ou sa page officielle Facebook / Instagram) : téléphone, site, services, horaires.
5. Aucune réponse « de mémoire ». Rien ne s'invente. Cellule vide = information non trouvée.

## Les annuaires servent à TROUVER, pas à copier
Les annuaires (PagesJaunes, idGarages, Vroomly, allogarage…) ne sont utiles que pour découvrir le NOM DE DOMAINE ou la page Facebook officielle du garage.
Dès que tu as trouvé le site ou la page officielle, ouvre-le et ne prends les données (téléphone, services, horaires) que là.
Si le garage n'a ni site ni page officielle : `status=a_verifier`, notes = « aucune source officielle ». Ne remplis pas `phone` depuis l'annuaire.
Attention aux homonymes : même nom mais autre commune/département (ex. Arques 62 ≠ Arques 11) = autre entreprise.

## Sources autorisées / interdites
- Autorisé : site officiel du garage, ses mentions légales, sa page officielle de réseau social, son propre texte de contact.
- Un numéro de téléphone vu seulement dans un annuaire ou une fiche cartographique : mets-le en `notes` (« tel vu sur annuaire : … »), PAS dans `phone`, et laisse `status=a_verifier`.
- Interdit : copier des avis, notes, textes ou photos d'annuaires ou de Google Maps. Aucune photo copiée.

## Champs à renvoyer (CSV UTF-8, virgule, EN-TÊTE EXACT, 10 lignes, même ordre que l'entrée)
siret,phone,website,services,opening_hours,description,source_type,source_url,last_verified_at,photo_url,photo_page_url,photo_license,photo_credit,photo_status,confidence,status,notes

- `siret` : recopié à l'identique.
- `phone` : 0XXXXXXXXX (10 chiffres, sans espaces), seulement s'il figure sur le site/la page officielle.
- `website` : URL complète https://… du site officiel.
- `services` : slugs séparés par `|` (barre verticale), choisis UNIQUEMENT parmi : entretien-revision, vidange, pneumatiques, freinage, diagnostic, climatisation, carrosserie, distribution-embrayage, batterie-electricite — seulement ceux explicitement proposés sur le site.
- `opening_hours` : `lun=08:00-12:00,14:00-18:00;sam=ferme` ; si les horaires changent selon la saison, laisse vide et note-le dans `description`/`notes`.
- `description` : 1 phrase factuelle, reformulée (jamais copiée), 240 caractères max.
- `source_type` : `site_officiel` (site ou page officielle du garage) ; sinon vide.
- `source_url` : la page exacte consultée. `last_verified_at` : date du jour AAAA-MM-JJ.
- `photo_*` : laisse vide (les photos sont ajoutées à la main).
- `confidence` : high / medium / low.
- `status` :
  - vide = publiable (site officiel consulté, entreprise reconnue, services listés, téléphone OU site) ;
  - `a_verifier` = introuvable, doute, ou information seulement partielle ;
  - `exclure` = fermé, déménagé, ou pas un garage ouvert au public (lavage, négoce, particulier sans atelier…), avec la raison en `notes`.
- `notes` : une phrase courte (ex. « site trouvé, mentions légales concordantes » ou « aucune présence web trouvée après 3 recherches »).

## Rendu
Renvoie (1) le CSV complet dans un bloc de code, (2) un tableau de 3 lignes de bilan : publiables / à vérifier / exclues.
N'ajoute aucune ligne ni colonne. Si tu n'as pas pu faire de recherche web, dis-le clairement au lieu de remplir.
