# ThinkWork — Spécifications techniques

**Version :** 1.0 — **Statut :** première rédaction à valider

## 1. Architecture imposée

| Couche | Technologie | Rôle |
|---|---|---|
| Outil de construction | Vite.js | Initialisation et serveur de développement |
| Interface | React.js | Pages et composants interactifs |
| Styles | Tailwind CSS | Mise en forme responsive |
| Backend | Node.js | Logique serveur et endpoints si nécessaires |
| Base de données | Supabase (PostgreSQL) | Stockage structuré des contenus |
| Hébergement | Netlify | Publication du front-end et fonctions serveur |
| Gestion de versions | GitHub | Dépôt du code et des documents |

## 2. Architecture générale

```text
Navigateur de l'élève
        |
        v
Application React (Vite + Tailwind CSS)
        |
        +------> localStorage
        |        Progression locale sans compte
        |
        +------> API Node.js (Netlify Functions)
        |        Logique serveur si nécessaire
        |
        +------> Supabase
                 Base PostgreSQL : cours, chapitres,
                 exercices, questions et ressources
```

Le front-end est une application React construite avec Vite. Netlify héberge le site et peut exécuter des fonctions serverless Node.js. Supabase fournit la base PostgreSQL.

Le projet ne prévoit pas d'authentification des élèves dans sa première version. La progression reste dans `localStorage`.

## 3. Organisation du dépôt

```text
thinkwork/
├── docs/
│   ├── specifications-fonctionnelles.md
│   ├── specifications-techniques.md
│   ├── design-system.md
│   └── cahier-des-charges.md
├── public/
│   ├── images/
│   └── documents/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── features/
│   │   ├── courses/
│   │   ├── exercises/
│   │   ├── quizzes/
│   │   ├── search/
│   │   └── progress/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── netlify/
│   └── functions/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── netlify.toml
└── README.md
```

Cette arborescence est une proposition de départ ; elle pourra évoluer après validation du plan de développement.

## 4. Front-end

### 4.1 Vite et React
- React organise l'interface en composants réutilisables.
- Vite assure le serveur local et la compilation de production.
- React Router pourra gérer les routes : accueil, cours, détail d'un cours, exercices, quiz, ressources et progression.

### 4.2 Tailwind CSS
- Utiliser les couleurs, espacements, tailles et arrondis du design system.
- Construire une interface responsive avec une approche mobile-first.
- Éviter les styles dispersés : réutiliser les composants et les classes cohérentes.

### 4.3 Composants envisagés
- `Header`, `Navigation`, `Footer`
- `SubjectCard`, `LevelSelector`, `ContentCard`
- `SearchBar`, `FilterPanel`
- `CourseContent`, `ResourceCard`
- `QuizQuestion`, `AnswerInput`, `QuizResult`
- `ProgressSummary`

## 5. Backend Node.js

Le backend Node.js sera exécuté sous forme de fonctions Netlify (`netlify/functions`) pour rester compatible avec l'hébergement Netlify.

Il pourra notamment :
- fournir des endpoints de lecture de contenus si un accès serveur est nécessaire ;
- effectuer des opérations qui ne doivent pas exposer de secrets dans le navigateur ;
- centraliser certaines validations.

Les fonctionnalités simples (calcul de score, filtres sur les contenus déjà chargés et progression locale) peuvent être exécutées côté navigateur. Il ne faut pas créer un serveur Node.js permanent séparé sans besoin identifié.

## 6. Base de données Supabase

### 6.1 Tables proposées

| Table | Champs principaux envisagés |
|---|---|
| `subjects` | `id`, `name`, `slug` |
| `school_levels` | `id`, `name`, `order_index` |
| `courses` | `id`, `subject_id`, `level_id`, `title`, `summary`, `content`, `published` |
| `exercises` | `id`, `course_id`, `title`, `difficulty`, `instructions`, `answer_type`, `correction` |
| `quizzes` | `id`, `course_id`, `title`, `difficulty` |
| `questions` | `id`, `quiz_id`, `question_text`, `question_type`, `explanation`, `order_index` |
| `choices` | `id`, `question_id`, `choice_text` |
| `answer_keys` (table privée) | `question_id`, réponse(s) attendue(s), règles de correction |
| `resources` | `id`, `course_id`, `type`, `title`, `url`, `description` |

Le schéma définitif et les relations seront établis avant les migrations SQL.

### 6.2 Sécurité
- Activer Row Level Security (RLS) sur les tables exposées via l'API Supabase.
- Définir des règles de lecture publique uniquement pour les contenus publiés.
- Interdire l'écriture publique dans les tables pédagogiques.
- Ne jamais exposer les réponses correctes dans les données téléchargées par le navigateur avant la validation d'un quiz.
- Conserver les clés de correction dans une table privée non accessible au rôle public ; faire vérifier les réponses par une fonction Node.js/Netlify si une correction côté serveur est nécessaire.
- Ne jamais placer la clé `service_role` dans le code front-end.
- La clé publique `anon`/publishable peut être utilisée côté client uniquement avec des politiques RLS adaptées.
- Les opérations d'administration du contenu doivent rester protégées et ne font pas partie de l'accès élève libre.

La présence de Supabase dans la stack ne signifie pas que les élèves doivent créer un compte.

## 7. Progression locale

Le navigateur conserve un historique minimal dans `localStorage`, par exemple :
- identifiant de l'activité ;
- date de tentative ;
- score ;
- nombre de questions ;
- statut terminé.

Aucune donnée d'identité n'est nécessaire. Prévoir une gestion des données absentes ou corrompues et un moyen d'effacer la progression.

## 8. Configuration et variables d'environnement

Exemple de variables à documenter dans `.env.example` :
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY` (ou clé publishable selon la configuration Supabase)

Les secrets serveur éventuels doivent être définis dans les variables d'environnement Netlify, sans préfixe `VITE_`, et ne doivent jamais être commités.

Le fichier `.env` réel doit être ignoré par Git.

## 9. GitHub et méthode de versionnement

- Héberger le dépôt source sur GitHub.
- Versionner les quatre documents dans `docs/`.
- Utiliser des commits avec des messages explicites.
- Garder `main` stable.
- Développer les fonctionnalités dans des branches dédiées si le projet le justifie.
- Ne jamais committer de clés API, mots de passe ou fichiers `.env`.

## 10. Netlify

- Connecter le dépôt GitHub à Netlify.
- Commande de build : `npm run build`.
- Dossier de publication : `dist`.
- Déployer les fonctions Node.js depuis `netlify/functions`.
- Configurer les variables d'environnement nécessaires dans Netlify.
- Vérifier les routes React en production avec une règle de redirection adaptée.

## 11. Qualité et tests

- Vérifier les pages sur mobile et ordinateur.
- Tester la navigation et les filtres.
- Tester les calculs de score avec plusieurs cas.
- Tester les réponses saisies et les corrections.
- Tester la sauvegarde et l'effacement de `localStorage`.
- Vérifier les règles RLS de Supabase.
- Vérifier le build de production avant déploiement.
- Contrôler l'accessibilité de base : clavier, libellés, contrastes et structure des titres.

## 12. Points techniques à confirmer avant le développement

- Choix final du routage React.
- Schéma SQL et politiques RLS.
- Format exact des contenus de cours.
- Méthode de correction pour chaque type d'exercice.
- Besoin réel de chaque endpoint Node.js.
- Stratégie de gestion des vidéos et fichiers PDF.
