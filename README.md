# BEZOK BTP SARL

Site vitrine de BEZOK BTP SARL, entreprise du bâtiment et des travaux publics en Côte d’Ivoire. Le projet présente l’entreprise, ses services, ses réalisations, ses partenaires et ses coordonnées.

## Sommaire

- [Pages du site](#pages-du-site)
- [Organisation des fichiers](#organisation-des-fichiers)
- [Aperçu en local](#aperçu-en-local)
- [Publication avec GitHub Pages](#publication-avec-github-pages)
- [Images et chemins](#images-et-chemins)
- [Formulaire de contact](#formulaire-de-contact)
- [Technologies et dépendances](#technologies-et-dépendances)
- [Avant la publication](#avant-la-publication)
- [Dépannage](#dépannage)

## Pages du site

| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil, présentation générale et témoignages |
| `qui_sommes_nous.html` | Présentation de l’entreprise et de sa direction |
| `pourquoi_nous_choisir.html` | Engagements, expérience et chiffres clés |
| `nos_services.html` | Services et domaines d’intervention |
| `nos_realisations.html` | Projets et photos des réalisations |
| `partenaires.html` | Logos et présentation des partenaires |
| `contact.html` | Coordonnées et formulaire de demande de contact |

Les pages partagent leur mise en forme dans `style.css` et leurs comportements JavaScript dans `script.js`.

## Organisation des fichiers

```text
.
├── index.html
├── contact.html
├── qui_sommes_nous.html
├── pourquoi_nous_choisir.html
├── nos_services.html
├── nos_realisations.html
├── partenaires.html
├── style.css
├── script.js
├── *.jpg, *.jpeg, *.png # Photos, logos et visuels du site
└── README.md
```

Toutes les images sont directement à la racine, au même niveau que `index.html`. Il n’y a pas de dossier d’images ni de sous-dossier à importer. Certains noms commencent par `partenaires-`, `realisations-` ou `external-` pour rester uniques et faciles à reconnaître.

## Aperçu en local

Le site ne nécessite ni installation de paquets ni compilation.

1. Ouvre le dossier du projet dans VS Code ou dans l’Explorateur de fichiers.
2. Ouvre `index.html` dans un navigateur.
3. Utilise la navigation pour vérifier les différentes pages.

Une connexion Internet est nécessaire pour charger Bootstrap, Font Awesome et pour ouvrir les liens externes comme WhatsApp et les réseaux sociaux.

## Publication avec GitHub Pages

1. Crée un dépôt GitHub ou clone le dépôt destiné au site.
2. Place les fichiers du projet à la racine du dépôt. `index.html` doit se trouver à cette racine, pas dans un deuxième sous-dossier `SITE BEZOK/`.
3. Vérifie que les fichiers d’images (`.jpg`, `.jpeg`, `.png`) sont présents à la racine avec les pages HTML.
4. Enregistre les modifications avec un commit, puis envoie-les sur GitHub avec Push/Synchroniser.
5. Dans le dépôt GitHub, ouvre **Settings > Pages**.
6. Dans **Build and deployment**, sélectionne **Deploy from a branch**, puis la branche contenant le site (souvent `main`) et le dossier `/(root)`. Enregistre.
7. Attends la fin du déploiement. GitHub affichera l’adresse du site dans la page Pages.

Pour un dépôt de projet, l’adresse ressemble généralement à `https://<nom-utilisateur>.github.io/<nom-du-depot>/`. Les liens internes et les chemins d’images relatifs fonctionnent aussi sous ce sous-chemin.

**Important :** importer uniquement les fichiers HTML ne suffit pas. Il faut envoyer aussi `style.css`, `script.js` et tous les fichiers d’images qui se trouvent à la racine.

## Images et chemins

Les images utilisées par les pages ont été copiées dans le projet et les références HTML/CSS pointent directement vers les fichiers à la racine. Cela évite de dépendre de l’hébergement de photos du site d’origine.

- Pour ajouter une image, place-la à la racine, à côté de `index.html`, puis référence son nom dans le fichier HTML ou CSS.
- Respecte exactement les majuscules, minuscules, espaces et caractères du nom de fichier. GitHub Pages distingue les majuscules des minuscules.
- Si tu renommes ou déplaces une image, mets à jour toutes ses références dans les pages et dans `style.css`.
- Avant de publier des photos, portraits ou logos, vérifie que BEZOK BTP dispose des droits nécessaires pour les afficher.

## Formulaire de contact

Le formulaire de `contact.html` prépare un message puis ouvre WhatsApp au numéro configuré dans `script.js` (`+225 07 89 18 55 55`). Le nom, le téléphone et le message sont requis; l’adresse e-mail est facultative.

Le formulaire ne transmet pas les demandes par e-mail, ne les enregistre pas sur un serveur et ne les conserve pas dans une base de données. L’utilisateur doit finaliser l’envoi dans WhatsApp. Le site est statique et ne comporte pas de service backend.

## Technologies et dépendances

- HTML pour le contenu des pages.
- CSS dans `style.css` pour la présentation et l’adaptation aux écrans mobiles.
- JavaScript dans `script.js` pour la navigation, les filtres, les animations et le formulaire WhatsApp.
- Bootstrap 5.3.3 et Font Awesome 5.15.1 sont chargés depuis des CDN externes.

Aucune commande `npm install` ou compilation n’est requise. Les styles Bootstrap et les icônes nécessitent cependant une connexion Internet pour être chargés depuis leurs CDN.

## Avant la publication

- Vérifie les numéros de téléphone, l’adresse e-mail, les horaires et les liens sociaux.
- Confirme avec l’entreprise les descriptions, les chiffres clés et les témoignages affichés.
- Vérifie les droits d’utilisation des photos et des logos.
- Ouvre les pages après le déploiement et teste les images, la navigation et le formulaire sur téléphone et ordinateur.

## Dépannage

### Une image ne s’affiche pas

Vérifie qu’elle a été envoyée à la racine du dépôt et que son nom correspond exactement au chemin dans le HTML ou le CSS. Vérifie aussi les majuscules/minuscules.

### La page d’accueil affiche une erreur 404

Vérifie que `index.html` est à la racine du dépôt et que GitHub Pages publie la bonne branche avec le dossier `/(root)`.

### Les styles ou les icônes manquent

Vérifie la connexion Internet : Bootstrap et Font Awesome sont chargés depuis des CDN externes.

### Le formulaire n’envoie pas de courriel

C’est le fonctionnement prévu : il prépare une demande dans WhatsApp. Un envoi par e-mail ou un stockage des demandes nécessiterait un service supplémentaire.
