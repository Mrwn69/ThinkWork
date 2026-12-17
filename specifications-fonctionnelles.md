# ThinkWork — Spécifications fonctionnelles

**Version :** 1.0 — **Statut :** première rédaction à valider  
**Projet :** plateforme web gratuite d'aide aux élèves

## 1. Présentation

ThinkWork est une plateforme web d'aide au travail scolaire destinée aux collégiens et lycéens. Elle propose des ressources en mathématiques et en informatique, organisées par niveau scolaire, afin d'aider les élèves à réviser, comprendre les notions et s'entraîner.

Le site est accessible librement, sans création de compte.

## 2. Public cible

- Collégiens : 6e, 5e, 4e et 3e.
- Lycéens : Seconde, Première et Terminale.
- Utilisateurs débutants ou à l'aise avec les outils numériques.

Les contenus doivent employer un vocabulaire adapté au niveau sélectionné.

## 3. Périmètre pédagogique

### 3.1 Matières

**Mathématiques**
- Cours et fiches de révision.
- Définitions, propriétés, méthodes et exemples corrigés.
- Exercices avec réponses à saisir.
- QCM.

**Informatique**
- Cours d'informatique générale.
- Réseaux.
- Programmation.
- Notions et tutoriels adaptés au niveau.
- Exercices pratiques et QCM.

Les contenus sont classés de la 6e à la Terminale. La couverture exacte des programmes et la disponibilité de chaque chapitre devront être vérifiées avant publication.

### 3.2 Ressources complémentaires

- Vidéos explicatives (intégrées ou accessibles par lien).
- Fiches PDF téléchargeables.
- Tutoriels informatiques.
- Astuces et méthodes de révision.

Chaque ressource doit afficher clairement sa matière, son niveau et son thème.

## 4. Arborescence et pages

| Page | Contenu et rôle |
|---|---|
| Accueil | Présentation de ThinkWork, message de bienvenue, accès aux matières, accès rapide aux quiz et exercices |
| Matières | Choix entre Mathématiques et Informatique |
| Niveaux | Choix du niveau : 6e, 5e, 4e, 3e, Seconde, Première, Terminale |
| Cours | Liste des chapitres et fiches de cours d'une matière et d'un niveau |
| Détail d'un cours | Explications, définitions, exemples, schémas et ressources liées |
| Exercices | Liste des exercices filtrables |
| Quiz / QCM | Questions à choix multiples, validation et résultat |
| Exercice pratique | Saisie d'une réponse et correction automatique lorsque la réponse est objectivement vérifiable |
| Résultats | Score, pourcentage, réponses données, bonnes réponses et explications |
| Ressources | Vidéos, PDF, tutoriels et méthodes de révision |
| Recherche | Recherche globale avec filtres |

Il n'y a pas de page de connexion, d'inscription ou de profil nécessitant un compte.

## 5. Fonctionnalités détaillées

### F01 — Navigation
- Un menu permet d'accéder à l'accueil, aux cours, aux exercices et aux ressources.
- Les élèves peuvent revenir facilement à la page précédente ou à l'accueil.
- La navigation doit fonctionner sur ordinateur, tablette et mobile.

### F02 — Choix de la matière et du niveau
- L'élève choisit Mathématiques ou Informatique.
- Il choisit ensuite son niveau scolaire.
- Les contenus affichés correspondent à ces choix.

### F03 — Consultation des cours
- Afficher le titre, le résumé et le contenu du cours.
- Présenter les définitions et les méthodes de manière lisible.
- Ajouter des exemples corrigés, images et schémas lorsque cela aide la compréhension.
- Proposer des ressources associées.

### F04 — Exercices pratiques
- Afficher une consigne et une zone de réponse.
- Permettre à l'élève de valider sa réponse.
- Comparer la réponse à une réponse attendue ou à une règle de correction définie.
- Afficher le résultat et une explication.
- Pour les réponses qui peuvent avoir plusieurs formulations correctes, prévoir des règles de correction adaptées ou une correction indicative plutôt que prétendre à une correction parfaite.

### F05 — Quiz et QCM
- Afficher une série de questions et plusieurs propositions.
- Permettre de sélectionner une réponse, puis de valider.
- Calculer automatiquement le score.
- Afficher le nombre de bonnes réponses et le pourcentage de réussite.
- Présenter la correction question par question.

### F06 — Corrections pédagogiques
Après un exercice ou un quiz, afficher :
- Le score obtenu.
- Le pourcentage de réussite.
- La réponse de l'élève.
- La réponse attendue.
- Une explication simple de la correction.

### F07 — Recherche et filtres
- Barre de recherche sur les contenus.
- Filtre par matière.
- Filtre par niveau scolaire.
- Filtre par difficulté : facile, moyen, difficile.
- Filtre ou catégorie de contenu : cours, exercice, quiz, tutoriel, vidéo ou PDF.
- Afficher un message clair si aucun résultat ne correspond.

### F08 — Ressources
- Ouvrir les vidéos explicatives.
- Télécharger les fiches PDF.
- Consulter les tutoriels informatiques.
- Consulter les astuces et méthodes de révision.
- Signaler clairement les liens externes.

### F09 — Progression locale sans compte
- Enregistrer sur l'appareil le nombre de quiz réalisés, les derniers scores et les exercices terminés.
- Calculer une moyenne de réussite à partir des tentatives enregistrées.
- Afficher une page ou un bloc « Ma progression » accessible sans compte.
- Utiliser le stockage local du navigateur (`localStorage`).
- Prévenir que les données restent sur le navigateur et peuvent disparaître si les données du site sont effacées ou si l'élève change d'appareil.
- Ne pas enregistrer de nom, adresse e-mail ou donnée personnelle inutile.
- Prévoir un bouton pour effacer les données de progression locales.

### F10 — Accessibilité et ergonomie
- Interface responsive.
- Contrastes suffisants et textes lisibles.
- Navigation utilisable au clavier.
- Libellés compréhensibles pour les boutons et champs.
- Ne pas transmettre une information uniquement par la couleur.

## 6. Règles de gestion

1. L'accès aux contenus ne nécessite aucun compte.
2. Les matières disponibles au lancement sont les mathématiques et l'informatique.
3. Les niveaux proposés sont 6e, 5e, 4e, 3e, Seconde, Première et Terminale.
4. Les difficultés sont classées en facile, moyen et difficile.
5. Les scores sont calculés automatiquement à partir des réponses et du barème de chaque activité.
6. La progression est sauvegardée localement sur l'appareil, et non dans un compte distant.
7. Si le stockage local est indisponible, les activités restent utilisables ; seule la sauvegarde de progression peut être indisponible.
8. Les contenus pédagogiques doivent être relus et vérifiés avant publication.

## 7. Hors périmètre de la première version

- Création de comptes et authentification des élèves.
- Espace professeur ou administrateur avancé.
- Messagerie ou réseau social entre élèves.
- Classement public des élèves.
- Sauvegarde synchronisée de la progression entre plusieurs appareils.
- Correction automatique de réponses libres complexes nécessitant une compréhension sémantique.

## 8. Critères d'acceptation principaux

- Un élève peut consulter un cours sans se connecter.
- Un élève peut choisir une matière et un niveau.
- Un élève peut réaliser un QCM et obtenir un score correct.
- Un élève peut saisir une réponse à un exercice et voir la correction prévue.
- Les corrections présentent une explication.
- La recherche et les filtres permettent de retrouver les contenus.
- La progression est retrouvée après rechargement du site sur le même navigateur.
- Le site reste utilisable sur mobile et ordinateur.
