# ThinkWork — Spécifications techniques

**Version : 1.1 — MVP mathématiques Première/Terminale — mobile-first**

## 1. Stack imposée
| Couche | Technologie | Rôle |
|---|---|---|
| Outil | Vite.js | Développement et compilation |
| Interface | React.js | Pages et composants |
| Styles | Tailwind CSS | Responsive mobile-first |
| Backend | Node.js | Logique serveur nécessaire |
| Base de données | Supabase / PostgreSQL | Contenus pédagogiques |
| Hébergement | Netlify | Site et fonctions serveur |
| Versionnement | GitHub | Code et documentation |

## 2. Périmètre technique
Une seule matière : mathématiques. Deux niveaux : Première et Terminale. Accès libre sans compte élève. Le MVP comprend cours, chapitres, exercices, quiz, corrections, recherche et progression locale.

## 3. Architecture
Navigateur mobile/tablette/ordinateur → React avec Vite et Tailwind. Le navigateur utilise le stockage local pour la progression. Les fonctions Netlify exécutent les opérations serveur nécessaires et communiquent avec Supabase PostgreSQL.

Aucune authentification élève n'est prévue. La progression reste sur l'appareil.

## 4. Organisation proposée
Les quatre documents Markdown sont actuellement à la racine du dépôt et peuvent y rester.
- public/ : images et documents
- src/components/ : composants communs
- src/pages/ : pages
- src/features/courses/
- src/features/exercises/
- src/features/quizzes/
- src/features/search/
- src/features/progress/
- src/data/, src/hooks/, src/lib/, src/styles/
- netlify/functions/ : fonctions Node.js
- fichiers de configuration Vite, Tailwind, Netlify et package.json

## 5. Front-end et mobile-first
Utiliser React avec des composants réutilisables et un routage adapté aux pages accueil, niveaux, chapitres, cours, exercices, quiz et progression. Avec Tailwind, les styles de base ciblent le mobile, puis les breakpoints enrichissent la mise en page. Éviter les largeurs fixes et débordements horizontaux.

Composants envisagés : Header, MobileNavigation, LevelCard, ChapterCard, CourseContent, MathFormula, SearchBar, MobileFilters, QuizQuestion, AnswerInput, QuizProgress, QuizResult et ProgressSummary.

Évaluer KaTeX ou MathJax pour le rendu des formules. Le choix final doit garantir la lisibilité sur smartphone.

## 6. Backend Node.js
Les fonctions Node.js sont exécutées via Netlify Functions. Les utiliser lorsqu'une opération serveur est nécessaire, par exemple pour vérifier une réponse sans révéler la solution au navigateur. Les filtres simples, calculs de score non sensibles et progression peuvent rester côté client. Ne pas créer de serveur permanent sans besoin identifié.

## 7. Supabase
Tables envisagées :
- school_levels : Première et Terminale.
- chapters : niveau, titre, slug, description, statut de publication.
- courses : chapitre, titre, contenu, statut de publication.
- exercises : chapitre, consigne, difficulté, type de réponse.
- quizzes : chapitre, titre, difficulté.
- questions : quiz, énoncé, type, explication, ordre.
- choices : question et proposition.
- answer_keys : réponses attendues et règles de correction, table privée si nécessaire.
- resources : chapitre, type, titre, URL et description.

Aucune table de compte élève n'est requise pour le MVP.

## 8. Sécurité
Activer RLS sur les tables exposées. Autoriser publiquement uniquement la lecture des contenus publiés. Interdire l'écriture publique dans les tables pédagogiques. Ne pas envoyer les réponses correctes au navigateur avant validation si cela révèle les solutions. Garder les clés secrètes côté serveur. Ne jamais exposer la clé service_role dans le front-end ou dans GitHub. Ne collecter aucune donnée personnelle inutile.

## 9. Progression locale
Stocker seulement l'identifiant d'activité, la date, le score, le nombre de questions et le statut terminé. Prévoir la gestion des données invalides, un résumé de progression, une action d'effacement et une information sur l'absence de synchronisation.

## 10. Configuration et déploiement
Variables publiques possibles : VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY (ou clé publishable). Les secrets serveur sont configurés dans Netlify, sans préfixe VITE_. Le fichier .env réel doit être ignoré par Git.

Netlify : build npm run build, dossier dist, fonctions dans netlify/functions et redirection adaptée au routage React.

## 11. Tests
Tester en priorité sur smartphone, puis tablette et ordinateur. Vérifier navigation tactile/clavier, formules, absence de débordement, scores, corrections, stockage local, politiques RLS, accessibilité et build de production.

## 12. Points à confirmer
Routage React, KaTeX ou MathJax, schéma SQL et politiques RLS, formats de réponses, besoin exact des fonctions Node.js et stockage des PDF/liens vidéo.
