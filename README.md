# TP

TP Vue.js : Gestionnaire de tâches ou de quêtes


Contexte
On va travailler sur un projet qui vous permettra de mettre en pratique tout ce qu’on a vu
en cours sur Vue.js. L’idée, c’est de créer une petite application qui gère une liste de
tâches ou de quêtes, un peu comme Trello ou un journal de jeu vidéo.

Vous aurez le choix entre deux thèmes :
● Un gestionnaire de quêtes façon RPG (pour les fans de jeux vidéo)
● Un gestionnaire de tâches façon Trello (pour les plus pros)

Petite précision : Si vous choisissez le thème RPG, évitez de passer trop de temps sur le
design "fantasy" – l’important, c’est la logique Vue.js. Pareil pour le thème pro : on ne vous
demande pas un clone parfait de Trello, juste les fonctionnalités de base.


Objectifs pédagogiques

À la fin de ce TP, vous devez être capables de :
● Créer une application Vue.js modulaire (avec des composants bien séparés).
● Gérer un état réactif (les données qui changent et mettent à jour l’affichage).
● Faire communiquer des composants entre eux (props, emit).
● Utiliser les directives de base (v-for, v-if, v-model, etc.).
● Sauvegarder des données dans le localStorage (pour que ça persiste après un rafraîchissement de page). Cette partie fera l’objet d’un exemple plus bas.

Fonctionnalités obligatoires

1. Le tableau (Board)
Votre application doit afficher un tableau avec au moins 3 colonnes. Chaque colonne représente un état (ex : "À faire", "En cours", "Terminée").
● Pour le thème RPG, les états pourraient être : "Disponible", "En cours", "Terminée",
"Échouée".
● Pour le thème pro : "À faire", "En cours", "En validation", "Terminée".
Conseil : Commencez par coder un tableau statique (en dur dans le HTML) pour bien
comprendre la structure, puis passez au dynamique.

2. Les cartes (Cards)
Chaque colonne contient des cartes (une carte = une tâche ou une quête).
● Les cartes doivent être générées dynamiquement avec v-for.
● Chaque carte doit avoir :
○ Un titre (obligatoire).
○ Une description (obligatoire).
○ Une priorité (pour le thème pro) ou un niveau de difficulté (pour le thème
RPG).
○ Un statut (qui correspond à la colonne dans laquelle elle se trouve).
○ D’autres infos au choix (ex : date limite, récompense, personne assignée,
etc.).

3. Ajout et modification de cartes
● Vous devez avoir un formulaire pour :
○ Ajouter une nouvelle carte (elle doit apparaître dans la colonne "À faire" ou
"Disponible" par défaut).
○ Modifier une carte existante (quand on clique dessus, le formulaire se remplit
avec ses infos).
Exigences pour le formulaire :
● Utilisez v-model pour lier les champs du formulaire aux données.
● Validez que le titre n’est pas vide avant d’ajouter.
● Pour la priorité/difficulté, utilisez un <select> ou des boutons radio.

Exemple de code pour le formulaire :

Remarque : Je vous conseille de séparer l’ajout et la modification dans deux méthodes
différentes, même si on peut factoriser. Ça évite les bugs.

4. Communication entre composants
Votre application doit utiliser :
● props pour passer des données de parent à enfant. Exemple : Board.vue passe la
liste des cartes à Column.vue via une prop.
● emit pour envoyer des événements de enfant à parent. Exemple : Quand on clique
sur "Supprimer" dans Card.vue, le composant émet un événement @delete-card
que Column.vue écoute.
Cas concret :
● Si l’utilisateur supprime une carte, Card.vue émet un événement → Column.vue
le capte et met à jour sa liste de cartes → Board.vue n’a rien à faire (c’est
Column.vue qui gère).
● Si l’utilisateur déplace une carte d’une colonne à une autre, c’est Board.vue qui doit
gérer le changement (car il a la liste complète des colonnes).
Attention : Évitez de faire remonter les événements jusqu’à App.vue si ce n’est pas
nécessaire. Gardez la logique au plus près des composants concernés.

5. Rendu conditionnel
Utilisez v-if/v-else pour :
● Changer la couleur de fond d’une carte selon sa priorité (ex : rouge pour "Élevée",
vert pour "Faible").
● Afficher un badge (ex : "🏆 Récompense : 100 XP") si la quête est terminée.
● Masquer le bouton "Supprimer" si la carte est déjà dans la colonne "Terminée".

6. Architecture en composants
Votre projet doit être bien organisé. Voici une structure minimale attendue :
Notes :
● Vous pouvez ajouter d’autres composants si besoin (Modal.vue, Header.vue,
etc.), mais ce n’est pas obligatoire.
● Ne mettez pas toute la logique dans App.vue – c’est le piège classique des
débutants.
Fonctionnalités Vue.js à utiliser (obligatoire)
Fonctionnalité Où l’utiliser ? Exemple
Components Tous les éléments de l’UI Board, Column, Card, Form
Props Passer des données parent → enfant
Column reçoit cards depuis Board
Emit Événements enfant → parent Card émet @delete → Column écoute
v-if/v-else Rendu conditionnel Afficher un message si la liste est
vide
v-for Boucles sur des listes Générer les cartes d’une colonne
v-model Liaison double sens
(formulaires)
v-model="newCard.title"
Computed Données calculées Filtrer les cartes par statut
Watch Réagir aux changements de données
Sauvegarder dans localStorage
Slots Réutilisation de composants Un Modal générique avec
Persistance des données
● Sauvegardez la liste des colonnes et des cartes dans le localStorage.
● Restaurez ces données quand la page se recharge.
Exemple de code :
// Sauvegarde
localStorage.setItem('boardData', JSON.stringify(boardData));
// Chargement
let savedData = localStorage.getItem('boardData');
if (savedData) boardData.value = JSON.parse(savedData);
Attention : Le localStorage ne stocke que des chaînes de caractères. Pensez à utiliser
JSON.stringify() et JSON.parse().


Bonus (facultatifs mais appréciés)

Si vous avez fini les fonctionnalités obligatoires, vous pouvez ajouter :
● Recherche dynamique : Un champ de recherche qui filtre les cartes en temps réel.
● Filtres avancés : Filtrer par priorité, statut, etc.
● Drag & Drop : Déplacer les cartes entre colonnes avec la souris (utilisez la librairie
vue-draggable si vous voulez).
● Système de tags : Ajouter des mots-clés aux cartes (ex : #bug, #feature).
● Thème clair/sombre : Un bouton pour basculer entre les deux.
● Animations : Ajouter des transitions quand on déplace une carte.
● Responsive : Adapter l’affichage pour mobile.
● Statistiques : Afficher le nombre de cartes par colonne, le % de tâches terminées,
etc.

À noter : Les bonus ne sont pas obligatoires, mais ils peuvent vous rapporter des points
supplémentaires (à voir selon votre note de base).
Contraintes techniques
● Framework : Vue.js
● CSS : Libre. Vous pouvez utiliser du CSS pur, ou un préprocesseur comme SASS si
vous voulez.
● Backend : Aucun. Tout doit être géré en frontend avec localStorage.
● Librairies externes : Autorisées uniquement pour les bonus (ex :
vue-draggable pour le drag & drop).
● Code :
○ Propre : Nommage clair, pas de code dupliqué.
○ Commenté : Expliquez les parties complexes (surtout si vous utilisez des
trucs avancés).


Rendu et évaluation

À rendre :
○ Le code source.
○ Un README.md qui explique :
■ Le thème choisi et pourquoi.
■ Comment lancer le projet (npm install, npm run dev).
■ Les fonctionnalités implémentées (obligatoires + bonus).

Critères d’évaluation :
Critère Poids
Fonctionnalités obligatoires 60%
Architecture et composants 20%
Code propre et commenté 10%
Bonus 10%
Malus :
● Code non fonctionnel → -50% (à voir selon la gravité).
● Plagiat, travail en groupe, suspicion IA → 40% (je ferais vérifier vos rendu par une IA). Sauf pour le CSS

Conseils pour réussir
1. Commencez simple :
○ Faites d’abord une version minimale (1 colonne, 1 carte, pas de
persistance).
○ Ajoutez les fonctionnalités une par une.
2. Testez au fur et à mesure :
○ Vérifiez que chaque fonctionnalité marche avant de passer à la suivante.
○ Utilisez console.log() pour déboguer.
3. Organisez votre code :
○ Un composant = un fichier.
○ Évitez les fichiers de 300 lignes.
4. Gérez bien votre temps :
○ Ne passez pas 2 semaines sur le design. Concentrez-vous sur la logique
Vue.js.
○ Les bonus, c’est pour la fin (si vous avez le temps).
5. Demandez de l’aide si vous bloquez :
○ Posez vos questions en cours, par mail ou sur discord.
○ Envoyez des captures d’écran de votre code ou de l’erreur pour que je
puisse vous aider plus vite.

Exemple de workflow
1. Étape 1 : Structure statique
○ Créez le HTML/CSS du tableau et des cartes sans Vue.js.
○ Vérifiez que l’affichage est correct.
2. Étape 2 : Rendre dynamique
○ Remplacez le HTML statique par des v-for et des données en JavaScript.
○ Ajoutez v-model pour le formulaire.
3. Étape 3 : Logique métiers
○ Implémentez l’ajout/suppression/modification des cartes.
○ Ajoutez la persistance avec localStorage.
4. Étape 4 : Communication entre composants
○ Découpez en composants (Board, Column, Card, etc.).
○ Utilisez props et emit pour faire communiquer les composants.
5. Étape 5 : Bonus (si temps)
○ Ajoutez des fonctionnalités supplémentaires.
Dernière remarque : Ce TP est volontairement ouvert pour vous laisser de la liberté. Si
un point n’est pas clair, n’hésitez pas à me demander des précisions en cours.


# Choix du sujet

J'ai choisi la version pro, un gestionnaire de tâches, parce que j'en ai utilisé quelques-uns auparavant, notamment Notion, et je trouve qu'il n'est pas intuitif — il devient une problématique dans nos projets au lieu d'être un outil.


# Fonctionnalités implémentées

## Obligatoires

**Tableau (Board)**
5 colonnes fixes : À faire, En cours, En attente, Terminé, Abandonné. Les données sont stockées dans une liste plate unique (`cartes`), et un `computed` (`cartesByStatut`) distribue chaque carte dans la bonne colonne selon son statut.

**Cartes**
Chaque carte contient un titre, une description, une priorité (haute/moyenne/basse), un statut et une date d'échéance. Elles sont générées dynamiquement avec `v-for` via le composant `Card.vue`.

**Ajout de cartes**
Un formulaire dans une sidebar latérale permet d'ajouter une carte. Tous les champs sont liés avec `v-model`. Le titre est obligatoire (validation avant soumission). La priorité est sélectionnée via des boutons radio.

**Modification de cartes**
Un clic sur le crayon ouvre la sidebar en mode édition avec les champs pré-remplis. Un `watch` sur la prop `carteAModifier` détecte le changement et remplit le formulaire. Le bouton affiche "Modifier" au lieu d'"Ajouter".

**Suppression de cartes**
Le bouton supprimer est masqué avec `v-if` si la carte est en colonne "Terminé". Sinon, il émet un événement `supprimer-carte` qui remonte de `Card` → `Column` → `Board`, où la carte est filtrée hors de la liste.

**Communication entre composants**
- `props` : `Board` passe `colonne` et `cartes` à `Column`, qui passe `carte` à `Card`
- `emit` : `Card` émet vers `Column` qui relaie vers `Board` pour la suppression et la modification

**Rendu conditionnel**
- `v-if` pour masquer le bouton supprimer sur les cartes terminées
- `v-if` pour afficher un message "Aucune tâche" dans les colonnes vides
- Classes dynamiques (`:class`) pour colorer les cartes et badges selon la priorité

**Persistance (localStorage)**
Un `watch` sur la liste `cartes` sauvegarde automatiquement à chaque modification. Les données sont restaurées au chargement de la page.

## Bonus

**Recherche dynamique**
Un input dans le header filtre les cartes en temps réel. La recherche s'applique sur le titre et la description via un `computed` (`cartesFiltrees`). Sans valeur, toutes les cartes s'affichent.

**Filtres par priorité**
Trois boutons toggle dans le header (Haute / Moyenne / Basse) permettent de filtrer les cartes par priorité. Plusieurs filtres peuvent être actifs simultanément. La logique est intégrée dans `cartesFiltrees` avec la recherche.

**Statistiques**
Un bandeau sous le header affiche en temps réel le total de cartes, le pourcentage par statut et une barre de progression de complétion — calculés via un `computed`.


## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
