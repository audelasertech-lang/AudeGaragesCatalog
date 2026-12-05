# Prompt ChatGPT — vérification d'un lot (batch-NNN.csv)

À coller dans ChatGPT (avec navigation web activée), puis joindre UN fichier `data/batches/batch-NNN.csv`.

---

Tu aides à vérifier des garages automobiles du département de l'Aude (11) pour l'annuaire « Garage Aude ».
Le fichier joint contient des établissements issus de la base SIRENE (colonnes : siret, name, commune_name, postal_code, address, naf_code).

## Règles strictes
1. Sources légales uniquement : site officiel du garage, mentions légales, annuaires officiels, déclaration du garage. Pas de Google Maps, pas de copie d'avis, de textes ou de photos protégés d'annuaires concurrents.
2. N'invente RIEN : téléphone, site, horaires, services, description. Si tu ne trouves pas, laisse la cellule vide.
3. Ne modifie jamais la colonne `siret`. Une ligne en sortie par ligne en entrée.
4. Pour chaque ligne, vérifie d'abord que c'est bien un garage de réparation/entretien automobile encore en activité. Sinon : `status=exclure` et explique dans `notes`.

## Colonnes à renvoyer (CSV, UTF-8, séparateur virgule, en-tête exact)
siret,phone,website,services,opening_hours,description,source_type,source_url,last_verified_at,photo_url,photo_page_url,photo_license,photo_credit,photo_status,confidence,status,notes

- phone : format 0XXXXXXXXX (10 chiffres, sans espaces)
- website : URL complète https://…
- services : slugs séparés par `;` parmi entretien-revision, vidange, pneumatiques, freinage, diagnostic, climatisation, carrosserie, distribution-embrayage, batterie-electricite (uniquement ceux confirmés par la source)
- opening_hours : `lun=08:00-12:00,14:00-18:00;sam=ferme` (jours : lun,mar,mer,jeu,ven,sam,dim)
- description : 1 phrase factuelle max, reformulée, tirée de la source
- source_type : `site_officiel` ou `declaration_garage` ou `annuaire_officiel`
- source_url : page exacte consultée
- last_verified_at : date du jour AAAA-MM-JJ
- photo_* : un lien de photo uniquement si la licence permet la réutilisation (sinon vide) ; photo_status = `candidate` ou vide
- confidence : haute / moyenne / basse
- status : vide si publiable (source officielle + téléphone ou site + services), `a_verifier` si doute, `exclure` si hors périmètre ou fermé
- notes : une courte explication

Termine par un court rapport : nombre de lignes publiables, à vérifier, exclues.
