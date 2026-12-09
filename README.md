# CartoDrone — projet de départ

**Brief 3** · Sprint 2 · du **mardi 8** au **vendredi 18 décembre 2026** · travail individuel

Ce dépôt est le **point de départ** de votre site CartoDrone : un site web statique de plusieurs pages qui présente la cartographie de votre parcelle par drone, la fosse pédologique, les analyses du sol, et un **outil de recommandation** de cultures pour les agriculteurs. Il servira d'outil pédagogique aux futurs élèves du cours de pédologie.

Le dépôt ne contient **ni design ni code** : seulement la structure, des pages vides et un modèle de données. Le design, c'est **votre maquette** ; le contenu, c'est **votre terrain** ; le JavaScript, c'est **vous**.

> Le brief (PDF) fait foi. Ce fichier en est la liste de contrôle. lien: https://drive.google.com/file/d/1DercEqi35JPF_cBH-5QzghyamAthwwjk/view?usp=sharing

## Démarrer

1. Sur la page GitHub du modèle, cliquez sur **Use this template → Create a new repository**. Nommez-le `cartodrone` et laissez-le **public** (c'est nécessaire pour GitHub Pages gratuit).
2. Clonez **votre** dépôt, puis ouvrez le dossier dans VS Code :

   ```bash
   git clone https://github.com/VOTRE-COMPTE/cartodrone.git
   ```

3. Clic droit sur `index.html` → **Open with Live Server**. Le site s'affiche sans style : c'est normal.
4. Activez **GitHub Pages dès le premier jour** (voir plus bas) : vous pourrez tester sur un vrai téléphone tout au long du projet.
5. Faites **au moins un commit par jour**, avec un message qui dit ce que vous avez fait (`Ajoute le menu responsive`, `Complète les besoins du manioc`…).

## Arborescence

```
cartodrone/
├── README.md                 ← cette consigne (à renommer en CONSIGNE.md avant le rendu)
├── index.html                ← accueil : le projet et son intérêt
├── pages/
│   ├── cartographie.html     ← la cartographie par drone et GPS
│   ├── fosse.html            ← la réalisation de la fosse pédologique
│   ├── analyses.html         ← les analyses physico-chimiques du sol
│   ├── recommandation.html   ← l'outil de recommandation de cultures
│   ├── a-propos.html         ← vous, le contexte, les crédits
│   └── contact.html          ← le formulaire de contact amélioré
├── css/
│   └── style.css             ← UNE feuille de style pour toutes les pages
├── js/
│   ├── script.js             ← UN script pour toutes les pages
│   └── donnees.js            ← les données de l'outil : votre sol et les besoins des cultures
├── images/                   ← vos photos et illustrations, optimisées
├── videos/                   ← vos capsules vidéo, compressées
└── docs/
    ├── documentation-technique.md
    ├── rapport-fosse.md
    └── rapport-cartographie.md
```

**Déjà en place** : chaque page a son `<head>` complet, un en-tête avec le menu, un `<main>` et un pied de page. Les liens du menu fonctionnent entre toutes les pages, et un commentaire `<!-- TODO -->` dans chaque `<main>` dit ce qu'on y attend. Vous pouvez modifier, renommer ou ajouter des pages : gardez seulement des liens qui marchent.

Les fichiers `.gitkeep` servent uniquement à garder les dossiers vides dans Git : supprimez-les quand vous y mettez vos fichiers.

## Ce que le brief exige

Cochez au fur et à mesure : `[ ]` devient `[x]`.

### Contenu

- [ ] Une page d'accueil qui présente le projet et son intérêt
- [ ] Un menu simple pour choisir une catégorie : **cartographie**, **réalisation de la fosse**, **analyses du sol**
- [ ] Pour chaque catégorie : une petite explication **et** un lien vers une ressource web appropriée
- [ ] Des capsules vidéo **réalisées par vous-même**
- [ ] Une page « À propos » et une page « Contact »
- [ ] Des informations biologiques **exactes** et des images de qualité (c'est évalué)

### Outil de recommandation

- [ ] L'utilisateur **choisit une culture**
- [ ] L'outil indique si la culture **peut réussir ou non** dans les conditions actuelles du sol
- [ ] L'outil indique **la quantité de chaque élément à ajouter** (azote, phosphore, potassium, matière organique…) pour satisfaire les besoins de la culture, par hectare **et** pour la surface de votre parcelle
- [ ] Les besoins des cultures sont stockés dans un tableau, dans le code (`js/donnees.js`), pas dans une base de données
- [ ] Au moins **5 cultures** adaptées à votre région, avec des valeurs vérifiées et une source (sauf autre consigne de votre formateur)

### Technique

- [ ] HTML5 sémantique, CSS3 et JavaScript : **aucun framework ni bibliothèque** (ni Bootstrap, ni Tailwind, ni jQuery…)
- [ ] Plusieurs pages, avec une navigation intuitive
- [ ] Un design moderne, **fidèle à votre maquette** et responsive (téléphone, tablette, ordinateur)
- [ ] Un formulaire de contact interactif, avec des champs supplémentaires
- [ ] De la manipulation du DOM en JavaScript
- [ ] Un site rapide : images redimensionnées et compressées, vidéos courtes et compressées

## Les données de l'outil : `js/donnees.js`

Ce fichier contient deux constantes, utilisables dans `script.js` sur la page de recommandation :

- **`analyseSol`** : les résultats de **vos** analyses (pH, azote, phosphore, potassium, matière organique, texture), la surface de la parcelle et la profondeur analysée. Tout vaut `null` pour l'instant : à vous de le remplir.
- **`besoinsCultures`** : un tableau avec **un objet par culture**. Le maïs est donné en exemple, avec des valeurs **indicatives** et `aVerifier: true`. Vérifiez-les avec votre formateur d'agronomie, indiquez la source, puis ajoutez vos cultures avec **exactement les mêmes champs**.

Toutes les quantités sont en **kg/ha**, avec les mêmes unités des deux côtés : ce que le sol contient et ce dont la culture a besoin se comparent alors directement. Convertir les résultats du laboratoire (mg/kg, %) en kg/ha fait partie du travail : détaillez le calcul dans `docs/rapport-fosse.md`.

## Règles du jeu

Ce sont celles du sprint 1.

- Une feuille `css/style.css` et un script `js/script.js` partagés par toutes les pages ; le script est chargé avec `defer` dans le `<head>`.
- `const` par défaut, `let` si la valeur change, jamais `var` ; `addEventListener`, jamais `onclick="…"` dans le HTML.
- Des classes plutôt que `style` : le JavaScript décide **quand**, le CSS décide **comment**. `textContent` plutôt qu'`innerHTML`.
- Des noms en français : `camelCase` en JavaScript (`boutonMenu`, `afficherResultat`), minuscules et tirets pour les classes CSS (`.menu-principal`). Des noms de fichiers sans espaces, sans accents et en minuscules (`fosse-horizons.webp`).
- Tout ce qui se fait à la souris se fait aussi au clavier ; chaque image a un `alt` utile ; chaque champ a son `<label>`.
- Un code commenté et rangé par sections (`/* ===== MENU ===== */`), une console propre au rendu.
- **Tapez votre code vous-même** : vous devrez l'expliquer à l'oral.

## Avant de rendre : les vérifications

- [ ] Le HTML de **chaque page** est valide : [validator.w3.org](https://validator.w3.org/) (0 erreur)
- [ ] Le CSS est valide : [jigsaw.w3.org/css-validator](https://jigsaw.w3.org/css-validator/) (0 erreur)
- [ ] L'accessibilité est testée avec [WAVE](https://wave.webaim.org/) ou l'extension axe DevTools
- [ ] Lighthouse (`F12` → *Lighthouse*) : performance, accessibilité, bonnes pratiques
- [ ] Le site est testé sur Chrome, Firefox et Edge (et Safari si possible)
- [ ] Le site est testé sur téléphone, tablette et ordinateur : mode appareil (`Ctrl + Maj + M`), puis un vrai téléphone grâce à GitHub Pages
- [ ] Aucun défilement horizontal sur téléphone
- [ ] Console : 0 erreur, 0 `console.log` oublié, sur **toutes** les pages
- [ ] Onglet *Réseau* : aucune erreur 404

## Livrables

- [ ] Le lien de votre **dépôt GitHub** (code organisé, commits réguliers)
- [ ] Le lien de votre site sur **GitHub Pages**
- [ ] Le lien de votre **maquette** (Figma)
- [ ] `docs/documentation-technique.md` : le développement et les fonctionnalités
- [ ] `docs/rapport-fosse.md` : l'activité sur la parcelle, la fosse pédologique et l'analyse du sol
- [ ] `docs/rapport-cartographie.md` : la cartographie réalisée avec les données du drone
- [ ] Votre propre `README.md` (voir la dernière partie)

## Publier sur GitHub Pages

1. Envoyez votre code sur GitHub : `git push`.
2. Sur GitHub, dans votre dépôt : **Settings → Pages**. *Source* : **Deploy from a branch** ; *Branch* : **main**, dossier **/ (root)** → **Save**.
3. Attendez une ou deux minutes : votre site est à l'adresse `https://VOTRE-COMPTE.github.io/cartodrone/`.
4. Ensuite, chaque `git push` met le site à jour.

Trois pièges classiques :

- **Les majuscules comptent en ligne.** Windows confond `Photo.JPG` et `photo.jpg`, GitHub Pages non : une image qui s'affiche chez vous peut manquer en ligne. Écrivez tous vos noms de fichiers en minuscules.
- **Les chemins sont toujours relatifs** : `images/carte.webp` ou `../css/style.css`. Jamais `C:\Users\…` ni `/images/…` (avec la barre au début, le chemin oublie le `/cartodrone/` de l'adresse).
- **Les vidéos lourdes sont refusées.** GitHub bloque les fichiers de plus de 100 Mo et avertit dès 50 Mo. Visez quelques Mo par capsule (courte, en 720p, compressée avec HandBrake par exemple), ou publiez-la sur YouTube et intégrez-la dans votre page.

## Votre README

Avant le rendu, renommez ce fichier en `CONSIGNE.md` et créez votre propre `README.md` avec : le titre du projet, une phrase de présentation, le lien du site en ligne, le lien de la maquette, les liens vers les trois documents de `docs/` et votre nom.

## Ressources

- Les cours et exercices des briefs 1 et 2 : HTML, CSS et JavaScript.
- [MDN en français : HTML](https://developer.mozilla.org/fr/docs/Web/HTML) · [CSS](https://developer.mozilla.org/fr/docs/Web/CSS) · [JavaScript](https://developer.mozilla.org/fr/docs/Web/JavaScript)
- [Documentation de GitHub Pages](https://docs.github.com/fr/pages)

Bon terrain, bons vols, et bon code !
