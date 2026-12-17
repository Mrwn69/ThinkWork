# ThinkWork — Cahier des charges

**Version :** 1.0 — **Statut :** première rédaction à valider

## 1. Contexte du projet

Le projet ThinkWork consiste à concevoir et développer une plateforme web gratuite destinée à aider les collégiens et lycéens dans leur travail scolaire. Le site rassemble des cours, des exercices, des quiz et des ressources complémentaires en mathématiques et en informatique.

Le projet permet également de mettre en pratique les compétences de conception, de développement web, de gestion de base de données, de tests et de déploiement.

## 2. Objectifs

- Créer un site web fonctionnel, clair et facile à utiliser.
- Donner accès à des contenus de mathématiques et d'informatique.
- Couvrir les niveaux de la 6e à la Terminale.
- Proposer des cours illustrés, des exercices pratiques et des QCM.
- Calculer automatiquement les scores et afficher des corrections expliquées.
- Permettre une recherche par matière, niveau et difficulté.
- Proposer des ressources complémentaires.
- Conserver une progression locale sans compte.
- Apprendre et appliquer HTML/CSS/JavaScript via React, ainsi que les outils de développement imposés.

## 3. Utilisateurs et accès

Les utilisateurs sont les collégiens et lycéens. L'accès est libre, sans inscription ni connexion.

Les résultats et la progression sont enregistrés uniquement dans le navigateur de l'utilisateur. Ils ne sont pas synchronisés entre plusieurs appareils.

## 4. Périmètre fonctionnel

Le site doit inclure :
- une page d'accueil ;
- une rubrique Mathématiques ;
- une rubrique Informatique ;
- un choix de niveau de la 6e à la Terminale ;
- des pages de cours avec définitions, explications, exemples et illustrations ;
- des exercices à réponses saisies ;
- des quiz et QCM ;
- une correction détaillée après validation ;
- un score et un pourcentage de réussite ;
- une recherche avec filtres matière, niveau, difficulté et type de ressource ;
- une rubrique ressources avec vidéos, PDF, tutoriels et méthodes ;
- un espace de progression locale sans compte.

## 5. Contraintes techniques

La stack est imposée :

- **Vite.js** pour l'outillage du projet.
- **React.js** pour l'interface.
- **Tailwind CSS** pour le style.
- **Node.js** pour le backend, exécuté via les fonctions Netlify si des endpoints serveur sont nécessaires.
- **Supabase** pour la base de données PostgreSQL.
- **Netlify** pour l'hébergement et le déploiement.
- **GitHub** pour le dépôt du code et des documents.

Le site doit être responsive et compatible avec les navigateurs récents.

## 6. Contraintes de sécurité et de confidentialité

- Aucun compte élève n'est nécessaire.
- Ne collecter aucune donnée personnelle inutile.
- La progression reste dans le stockage local du navigateur.
- Prévoir une action pour effacer cette progression.
- Protéger les tables Supabase avec des règles RLS.
- Ne jamais exposer de clé secrète ou de clé `service_role` dans le front-end ou dans GitHub.
- N'autoriser publiquement que la lecture des contenus publiés.
- Vérifier les droits d'utilisation des textes, images, vidéos et documents.

## 7. Identité visuelle

Le design retenu est moderne, scolaire et clair :
- dominante bleu clair et blanc ;
- fond lumineux ;
- texte foncé et lisible ;
- cartes à coins arrondis ;
- boutons bleus ;
- interface épurée et responsive.

Le détail du système graphique est décrit dans `design-system.md`.

## 8. Livrables attendus

### Phase de préparation
1. `specifications-fonctionnelles.md`
2. `specifications-techniques.md`
3. `design-system.md`
4. `cahier-des-charges.md`

Les quatre fichiers sont au format Markdown et doivent être placés dans le dépôt GitHub.

### Phase de réalisation
- Dépôt GitHub structuré.
- Application React/Vite configurée.
- Connexion à Supabase et schéma de base de données.
- Pages et fonctionnalités développées progressivement.
- Tests fonctionnels et techniques.
- Site déployé sur Netlify.

## 9. Organisation prévisionnelle du développement

L'ordre détaillé sera défini dans un plan de développement validé avant le codage. L'ordre proposé est :

1. Préparer le dépôt GitHub et l'environnement de développement.
2. Installer et configurer Vite, React et Tailwind CSS.
3. Créer l'architecture des dossiers et la navigation.
4. Réaliser les composants communs et la page d'accueil.
5. Développer les pages matières et niveaux.
6. Développer l'affichage des cours et ressources.
7. Développer les exercices et leur correction.
8. Développer les quiz, scores et explications.
9. Développer la recherche et les filtres.
10. Développer la progression locale.
11. Configurer Supabase et les fonctions Node.js nécessaires.
12. Tester, corriger et déployer sur Netlify.

Chaque étape doit être testée avant de passer à la suivante.

## 10. Tests et critères de réussite

Le projet sera considéré comme fonctionnel lorsque :
- les pages principales sont accessibles ;
- les matières et niveaux sont correctement sélectionnables ;
- les cours et ressources s'affichent correctement ;
- les QCM calculent le bon score ;
- les exercices affichent une correction adaptée ;
- les explications de correction sont visibles ;
- les filtres donnent des résultats cohérents ;
- la progression est conservée après rechargement sur le même navigateur ;
- la progression peut être effacée ;
- l'affichage est utilisable sur mobile et ordinateur ;
- le build de production fonctionne ;
- le site est accessible via son hébergement Netlify.

## 11. Risques et points de vigilance

| Risque | Mesure prévue |
|---|---|
| Trop de contenus à produire pour sept niveaux | Organiser les contenus par matière, niveau et chapitre ; vérifier leur couverture progressivement |
| Réponses libres difficiles à corriger automatiquement | Commencer par des formats dont la correction est déterministe |
| Progression perdue en changeant d'appareil | Informer clairement que la sauvegarde est locale et sans synchronisation |
| Mauvaise configuration de la base | Définir et tester les politiques RLS avant publication |
| Site difficile à utiliser sur téléphone | Tester chaque page en responsive |
| Ressources externes indisponibles | Vérifier les liens et proposer une alternative lorsque possible |

## 12. Validation

Ce cahier des charges constitue la base de référence du projet. Les quatre documents doivent être relus et validés avant le début du développement. Toute évolution importante du périmètre doit être discutée et ajoutée aux documents avant sa réalisation.
