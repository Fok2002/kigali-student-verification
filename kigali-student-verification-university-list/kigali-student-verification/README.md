# Kigali Student Verification

Site vitrine statique pour Kigali Student Verification, service indépendant basé à Kigali.

## Lancer le site

Aucune installation n’est nécessaire. Ouvrez `index.html` dans un navigateur. Gardez `index.html`, `styles.css`, `script.js` et l’image du logo dans le même dossier.

## Fonctionnement du formulaire

Le formulaire vérifie les champs obligatoires dans le navigateur, puis ouvre WhatsApp avec un message prérempli vers le numéro professionnel configuré dans `script.js` (`250791376557`). Le parent/tuteur doit relire le message et appuyer sur Envoyer. **Le site ne sauvegarde pas les demandes et ne les envoie pas automatiquement.** Si WhatsApp n’est pas installé, le lien peut ouvrir WhatsApp Web.

## Coordonnées affichées

- WhatsApp : +250 791 376 557
- Email : foksiaallafi1@gmail.com

Pour changer ces coordonnées, modifiez les liens `wa.me` et `mailto:` dans `index.html` et le numéro dans `script.js`.

## Avant de proposer une vérification

- Pour un étudiant majeur, demandez son consentement explicite avant de chercher à obtenir ou communiquer des informations le concernant. Le fait d’être parent ou de financer les études ne donne pas automatiquement accès aux dossiers d’un adulte.
- Pour un étudiant mineur, vérifiez l’autorité du parent/tuteur et les règles applicables.
- Obtenez l’accord de l’établissement avant toute visite, demande auprès du personnel ou vérification sur place. Les agents ne doivent pas se présenter comme membres de l’université ni accéder à des dossiers sans autorisation.
- Définissez une procédure de vérification, une preuve datée et les limites du résultat. Une présence observée un jour ne prouve pas une fréquentation régulière.
- Ne collectez que les informations nécessaires. N’envoyez pas de pièces d’identité, mots de passe, relevés ou données financières sensibles par WhatsApp.
- Faites vérifier les obligations légales applicables au Rwanda en matière de protection des données avant le lancement commercial.

## Déploiement Netlify

Décompressez le ZIP. Dans Netlify, créez un nouveau déploiement manuel et glissez-déposez le dossier contenant `index.html`, `styles.css`, `script.js` et le logo. Pour mettre à jour un site existant, déployez le dossier complet du site, pas seulement `index.html`.

## Limite technique actuelle

Cette version reste un site statique : aucun tableau de bord administrateur, aucune base de données et aucun historique des demandes. Les demandes ne sont reçues que lorsque le parent envoie effectivement le message dans WhatsApp. Un système de stockage sécurisé pourra être ajouté ultérieurement si nécessaire, après définition des règles d’accès, de conservation et de suppression.


## Liste des établissements dans le formulaire
Le champ « Université / établissement » est maintenant une liste déroulante avec plusieurs établissements d’enseignement supérieur référencés par le Higher Education Council (HEC), ainsi qu’une option « Autre établissement ». La liste est indicative : vérifiez toujours le campus et le programme concernés sur le site officiel du HEC : https://www.hec.gov.rw/accredited-institutions.
