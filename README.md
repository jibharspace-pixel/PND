# Plant Nursey Digital

Site web pédagogique qui présente, étape par étape, la mise en place d'une pépinière de tomates : de la préparation du substrat jusqu'au repiquage des jeunes plants.

Projet réalisé dans le cadre de la formation DFS.

## Sommaire

- [Présentation]
- [Fonctionnalités]
- [Technologies utilisées]
- [Arborescence du projet]
- [Installation et lancement]
- [Organisation du code]
- [Personnalisation]
- [Responsive design]
- [Accessibilité]
- [Compatibilité]

## Présentation

Plant Nursey Digital est un site vitrine d'une seule page. Il guide le visiteur à travers les cinq étapes clés de la création d'une pépinière de tomate

Le site est construit sans framework ni bibliothèque : HTML, CSS et JavaScript natif

## Fonctionnalités

| Zone                | Description                                                                                                                                    |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| En-tête             | Logo et navigation placés en haut de la section d'accueil. Sur tablette et mobile, le menu se replie derrière un bouton ☰.                    |
| Accueil             | Bannière plein écran avec image de fond, titre, texte d'introduction et deux boutons d'accès rapide.                                           |
| À propos            | Présentation du projet et diaporama de 6 images. Chaque image se désagrège en 48 carreaux pour laisser apparaître la suivante.                 |
| Menu des étapes     | Cinq cartes qui résument chaque étape : une image, trois points clés et un bouton « Commencer l'exploration ».                                 |
| Fenêtres détaillées | Un clic sur l'image ou sur le bouton d'une carte ouvre une fenêtre avec 4 photos, une vidéo, un texte explicatif et des boutons de navigation. |
| Pied de page        | Logo, slogan, liens de navigation et coordonnées.                                                                                              |

Les cinq étapes présentées :

1. Préparation du substrat
2. Semis des graines
3. Germination et levée
4. Entretien des jeunes plants
5. Repiquage

Dans les fenêtres détaillées :

- le bouton « Etape suivante » ouvre directement l'étape suivante ;
- le lien « Accueil » ferme la fenêtre et ramène en haut de la page ;
- la fenêtre se ferme avec le bouton « Fermer » ou la touche Échap ;
- la vidéo se met en pause automatiquement à la fermeture ;
- toutes les fenêtres ont la même taille, le texte défile si besoin.

## Technologies utilisées

| Technologie  | Utilisation                                                                          |
| ------------ | ------------------------------------------------------------------------------------ |
| HTML5        | Structure sémantique : `header`, `main`, `section`, `article`, `dialog`, `footer`    |
| CSS3         | Variables, Flexbox, Grid, media queries, animations `@keyframes`                     |
| JavaScript   | Fenêtres détaillées, menu mobile et diaporama, sans bibliothèque                     |
| Google Fonts | Inter, Inder, Fauna One, Fredoka, Gloria Hallelujah, Fira Code, Roboto Mono, DM Sans |
| Cloudinary   | Hébergement des 5 vidéos des étapes                                                  |

## Arborescence du projet

```
PND/
├── index.html          Page unique du site
├── README.md           Documentation du projet
├── css/
│   └── style.css       Mise en forme et animations
├── script/
│   └── script.js       Interactions
└── img/
    ├── logo-PND-fdBlanc.png        Logo
    ├── HeroAccueil.png             Image de fond de l'accueil
    ├── apropos1.png ... apropos6.png   Diaporama À propos
    ├── etape1.jpg ... etape5.jpg       Images des cartes
    ├── etape1-a-*.jpg ... etape5-d-*.jpg   Photos des fenêtres détaillées
    └── fleche.svg                  Icône des cartes
```

## Installation et lancement

Aucune installation n'est nécessaire.

Méthode simple :

1. Télécharger ou cloner le dossier du projet.
2. Ouvrir `index.html` dans un navigateur.

Méthode recommandée, avec un serveur local :

- Visual Studio Code : installer l'extension Live Server, faire un clic droit sur `index.html` puis choisir « Open with Live Server ».
- Python : dans le dossier du projet, lancer la commande suivante puis ouvrir `http://localhost:8000`.

```
python -m http.server 8000
```

## Organisation du code

### index.html

| Identifiant               | Rôle                                       |
| ------------------------- | ------------------------------------------ |
| `#accueil`                | Bannière d'accueil                         |
| `#apropos`                | Présentation du projet et diaporama        |
| `#menu`                   | Cartes des 5 étapes et fenêtres détaillées |
| `#detail-1` à `#detail-5` | Fenêtres `dialog` de chaque étape          |

Une carte est reliée à sa fenêtre par l'attribut `data-detail`, qui contient l'identifiant de la fenêtre à ouvrir :

```html
<img
  src="img/etape1.jpg"
  alt="Préparation du substrat"
  data-detail="detail-1"
/>
<button class="btn-ouvrir" data-detail="detail-1">
  Commencer l'exploration →
</button>

<dialog id="detail-1" class="carte-detaillee">...</dialog>
```

Le bouton « Etape suivante » utilise de la même façon l'attribut `data-suivant` pour désigner la fenêtre à ouvrir ensuite.

### css/style.css

Le fichier est découpé en sections commentées, dans cet ordre :

| Section            | Contenu                                                                     |
| ------------------ | --------------------------------------------------------------------------- |
| FONDATIONS         | Import des polices, variables de couleurs et de typographie, styles de base |
| ÉLÉMENTS COMMUNS   | Espacement des sections, surtitres, boutons                                 |
| HEADER             | En-tête, navigation, bouton du menu mobile                                  |
| HERO               | Bannière d'accueil et superposition de dégradés sur l'image de fond         |
| À PROPOS           | Mise en page du texte et du diaporama                                       |
| DIAPORAMA À PROPOS | Carreaux et animation de désagrégation                                      |
| ÉTAPES             | Cartes du menu                                                              |
| FENÊTRES           | Fenêtres détaillées : photos, vidéo, en-tête, texte                         |
| FOOTER             | Pied de page                                                                |
| INTERACTIONS       | Effets au survol et contour au focus clavier                                |
| TABLETTE           | Adaptations jusqu'à 1200 px de large                                        |
| MOBILE             | Adaptations jusqu'à 768 px de large                                         |

Couleurs principales, définies dans `:root` :

| Variable       | Valeur    | Usage                             |
| -------------- | --------- | --------------------------------- |
| `--vert-nuit`  | `#0b2418` | Fond des sections                 |
| `--vert`       | `#349f36` | Boutons, bordures, pied de page   |
| `--vert-vif`   | `#34c759` | Titres des étapes, focus clavier  |
| `--vert-clair` | `#d0f0c0` | Mise en valeur du titre d'accueil |
| `--vert-gris`  | `#b5bfb0` | Bordures fines                    |
| `--blanc`      | `#ffffff` | Texte                             |

### script/script.js

| Bloc                      | Rôle                                                                                                           |
| ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Ouvrir une fenêtre        | Au clic sur une image ou un bouton qui porte `data-detail`, ouvre la fenêtre correspondante avec `showModal()` |
| Fermer une fenêtre        | Ferme la fenêtre au clic sur un bouton `.btn-fermer`                                                           |
| Retourner à l'accueil     | Ferme la fenêtre puis fait défiler la page jusqu'à l'accueil                                                   |
| Passer à l'étape suivante | Ferme la fenêtre actuelle et ouvre celle indiquée par `data-suivant`                                           |
| Arrêter la vidéo          | Met la vidéo en pause quand la fenêtre se ferme                                                                |
| Menu mobile               | Ouvre et ferme le menu, met à jour `aria-expanded`, referme le menu au clic sur un lien                        |
| Diaporama À propos        | Crée les carreaux, précharge les images et change d'image toutes les 6 secondes                                |

### Fonctionnement du diaporama

1. Une grille de 6 colonnes et 8 lignes de carreaux recouvre l'image. Chaque carreau affiche son propre morceau de l'image grâce à `background-size` et `background-position`.
2. Au changement, l'image placée sous les carreaux passe à l'image suivante.
3. Les carreaux disparaissent dans un ordre aléatoire : ils tournent, rétrécissent et s'effacent.
4. Après 2 secondes, les carreaux reprennent la nouvelle image et sont prêts pour le tour suivant.

## Personnalisation

| Besoin                                    | Où modifier                                                           |
| ----------------------------------------- | --------------------------------------------------------------------- |
| Changer une couleur                       | Variables de `:root`, en haut de `style.css`                          |
| Changer la vitesse du diaporama           | Valeur `6000` (en millisecondes) dans `setInterval`, dans `script.js` |
| Changer la taille des carreaux            | Constantes `COLONNES` et `LIGNES`, dans `script.js`                   |
| Ajouter ou retirer une image du diaporama | Tableau `imagesApropos`, dans `script.js`                             |
| Changer la vidéo d'une étape              | Attribut `src` de la balise `video` de la fenêtre concernée           |

Ajouter une sixième étape, sans toucher au JavaScript :

1. Copier une carte `article.carte` et remplacer `detail-5` par `detail-6` dans ses attributs `data-detail`.
2. Copier une fenêtre `dialog` et lui donner l'identifiant `detail-6`.
3. Dans la fenêtre de l'étape 5, remplacer le bouton « Retour aux étapes » par un bouton `.btn-suivant` avec `data-suivant="detail-6"`.

## Responsive design

| Écran      | Largeur         | Adaptations                                                                     |
| ---------- | --------------- | ------------------------------------------------------------------------------- |
| Ordinateur | Plus de 1200 px | Mise en page complète, navigation horizontale                                   |
| Tablette   | Jusqu'à 1200 px | Menu replié derrière le bouton ☰                                               |
| Mobile     | Jusqu'à 768 px  | Contenus en colonne, vidéo en premier dans les fenêtres, boutons pleine largeur |

## Accessibilité

- Texte alternatif sur les images.
- Fenêtres basées sur l'élément natif `dialog` : le navigateur gère le focus et la fermeture avec la touche Échap.
- Bouton du menu mobile avec `aria-label` et `aria-expanded`.
- Contour visible au focus clavier grâce à `:focus-visible`.
- Diaporama remplacé par un simple fondu lorsque le visiteur a activé l'option « réduire les animations » de son système (`prefers-reduced-motion`).

## Compatibilité

Le site fonctionne sur les navigateurs récents qui prennent en charge l'élément `dialog`, CSS Grid et les variables CSS : Chrome, Edge, Firefox et Safari
