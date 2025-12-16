# Projet de Synthèse d'Image - Ville Virtuelle Interactive

Ce projet est une application WebGL réalisée dans le cadre de l'examen de M1 MIA - Image et Interaction. Il simule un petit quartier urbain interactif où l'utilisateur peut naviguer et interagir avec son environnement.

## Installation et Lancement

Ce projet utilise **Three.js** et **Vite** pour la gestion des dépendances et le serveur de développement.

### Prérequis
- **Node.js** installé sur votre machine (nécessaire pour utiliser `npm` et lancer le serveur).

### Étapes
1. **Cloner ou télécharger le projet** dans un dossier local.
2. **Ouvrir un terminal** dans le dossier racine du projet.
3. **Installer les dépendances** (incluant Three.js) :
   ```bash
   npm install
   ```
   *Note : Cette commande installe automatiquement `three` et `vite` listés dans le fichier `package.json`.*
4. **Lancer le serveur de développement** :
   ```bash
   npx vite
   ```
5. **Ouvrir le navigateur** à l'adresse indiquée (généralement `http://localhost:5173`).

## Fonctionnalités Implémentées

### 1. Modélisation de la Scène
- Chargement d'un modèle 3D de ville (format GLB) comprenant bâtiments, routes, arbres et éléments urbains.
- Éclairage dynamique composé d'une lumière ambiante, d'une lumière hémisphérique et d'une lumière directionnelle (soleil) projetant des ombres.
- Lampadaires interactifs (SpotLights) qui s'activent en mode nuit.

### 2. Navigation (FPS)
- **Vue à la première personne** : La caméra suit les mouvements de la souris (Pointer Lock API).
- **Déplacements** : Touches `Z` `Q` `S` `D` (ou `W` `A` `S` `D`) pour se déplacer.
- **Collisions** : Système de détection de collision (Raycasting) empêchant le joueur de traverser les murs et les bâtiments.

### 3. Interactions
- **Portes** : Possibilité d'ouvrir et fermer certaines portes (Restaurant Hamburger, École Maternelle) en s'approchant et en appuyant sur `E`. Une animation fluide gère l'ouverture.
- **Lumière (Cycle Jour/Nuit)** :
    - Changement de la couleur du ciel (bleu jour / bleu nuit).
    - Activation/Désactivation des lampadaires.
    - Ajustement de l'intensité lumineuse globale.
    - Accessible via le bouton d'interface ou la touche `L`.
- **Objets Déplaçables** :
    - Possibilité de déplacer les poubelles par "Drag & Drop".
    - Nécessite de passer en mode curseur (touche `R`) puis de cliquer-glisser l'objet.
- **Météo (Pluie)** :
    - Système de particules simulant la pluie avec effet de vent.
    - Accessible via le bouton d'interface ou la touche `P`.

### 4. Interface et Feedback
- **Interface Utilisateur (UI)** : Barre de navigation et panneau de contrôle latéral au design moderne (Glassmorphism).
- **Feedback Visuel** : Notifications contextuelles ("Porte ouverte", "Mode Nuit", etc.) apparaissant à l'écran lors des interactions.

## Choix Techniques

- **Three.js** : Bibliothèque JavaScript choisie pour sa puissance et sa facilité à gérer le rendu WebGL (scène, caméra, lumières, chargeurs GLTF).
- **Vite** : Outil de build rapide et léger, préféré à Webpack pour sa simplicité de configuration et sa rapidité de rechargement à chaud (HMR).
- **Architecture Modulaire** : Le code est découpé en modules ES6 pour une meilleure maintenabilité :
    - `main.js` : Point d'entrée et boucle d'animation principale.
    - `scene.js` : Initialisation de la scène et du rendu.
    - `loaders.js` : Gestion du chargement des modèles 3D.
    - `controls.js` : Gestion des déplacements caméra.
    - `collisions.js` : Logique de détection des obstacles.
    - `lights.js` : Gestion de l'éclairage.
    - `weather.js` : Système de particules pour la pluie.
    - `feedback.js` : Gestion des notifications UI.
- **Raycasting** : Utilisé pour deux fonctionnalités critiques :
    1. La détection de collision (rayons horizontaux depuis le joueur).
    2. L'interaction avec la souris (détection de l'objet sous le curseur pour le déplacement).

## Contrôles

| Action | Touche / Contrôle |
|--------|-------------------|
| **Avancer** | `Z` ou `W` |
| **Reculer** | `S` |
| **Gauche** | `Q` ou `A` |
| **Droite** | `D` |
| **Regarder** | Souris |
| **Interagir (Portes)** | `E` |
| **Mode Jour/Nuit** | `L` ou Bouton Interface |
| **Pluie On/Off** | `P` ou Bouton Interface |
| **Mode Curseur / FPS** | `R` (Libère la souris pour le Drag & Drop) |
| **Déplacer objet** | Clic gauche maintenu (en mode curseur) |

---
*Projet réalisé individuellement pour l'examen de Synthèse d'Image.*
