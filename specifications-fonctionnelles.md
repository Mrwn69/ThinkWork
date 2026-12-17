# ThinkWork — Spécifications fonctionnelles

**Version : 1.1 — MVP**

## 1. Présentation
ThinkWork est une plateforme gratuite d'aide aux révisions. Le MVP se concentre exclusivement sur les mathématiques pour les élèves de Première et de Terminale. L'expérience est conçue en mobile-first : smartphone prioritaire, puis adaptation aux tablettes et ordinateurs. Aucun compte n'est nécessaire.

## 2. Public et périmètre pédagogique
- Public : élèves de Première et Terminale.
- Matière : mathématiques uniquement.
- Contenus : cours, fiches de révision, définitions, propriétés, méthodes, exemples corrigés, exercices, quiz/QCM et ressources complémentaires.
- Les contenus sont classés par niveau et chapitre. Les chapitres réellement disponibles sont indiqués clairement.

## 3. Pages du MVP
| Page | Fonction |
|---|---|
| Accueil | Présentation et accès direct aux deux niveaux |
| Choix du niveau | Sélection Première ou Terminale |
| Chapitres | Liste des chapitres disponibles pour le niveau |
| Cours | Notions, méthodes, exemples et formules |
| Exercices | Liste et lancement des exercices |
| Quiz | Questions, réponses et progression |
| Correction | Score, réponses et explications |
| Recherche | Recherche dans les cours, chapitres et exercices |
| Progression | Résumé des activités enregistrées sur l'appareil |

Aucune page de connexion, inscription, profil, informatique ou autre matière n'est prévue.

## 4. Fonctionnalités
### F01 — Navigation mobile-first
Navigation courte, cohérente et facile à utiliser au toucher. Les actions principales sont facilement accessibles au pouce. Aucun débordement horizontal du contenu courant.

### F02 — Choix du niveau
L'élève choisit Première ou Terminale. Les chapitres et activités affichés correspondent au niveau choisi.

### F03 — Cours
Chaque cours présente son niveau, son chapitre, un résumé, des définitions, propriétés, méthodes et exemples. Les formules doivent rester lisibles sur smartphone.

### F04 — Exercices
Afficher une consigne, permettre la saisie d'une réponse, vérifier celle-ci et présenter une correction expliquée. Commencer par des formats dont la correction automatique est fiable. Les réponses libres complexes pourront recevoir une correction indicative.

### F05 — Quiz et QCM
Présenter les questions et choix de réponse dans une mise en page adaptée au mobile. Afficher l'avancement, calculer le score et fournir une correction question par question.

### F06 — Résultats
Afficher score, pourcentage, réponses données, réponses attendues et explications. Proposer de recommencer ou de revenir au chapitre.

### F07 — Recherche
Rechercher dans les contenus disponibles et filtrer par niveau et type de contenu. Afficher un message clair en l'absence de résultat.

### F08 — Progression locale
Enregistrer les activités terminées et les scores dans le stockage local du navigateur. Afficher un résumé et permettre l'effacement des données. Prévenir que la progression n'est ni synchronisée ni transférée sur un autre appareil.

### F09 — Ressources
Proposer des ressources complémentaires associées aux chapitres de mathématiques, en indiquant leur type et leur niveau.

## 5. Règles de gestion
1. Le MVP propose uniquement les mathématiques.
2. Les seuls niveaux sont Première et Terminale.
3. L'accès est libre, sans compte.
4. Les contenus sont classés par niveau, chapitre et type.
5. Les scores suivent le barème défini pour chaque activité.
6. La progression est locale et non synchronisée.
7. Si le stockage local est indisponible, les contenus restent consultables.
8. Les réponses correctes ne doivent pas être exposées avant validation si une correction serveur est utilisée.
9. Les contenus sont vérifiés avant publication.

## 6. Hors périmètre
Autres matières, collège et Seconde, comptes, espace professeur, classement public, réseau social, synchronisation multi-appareils et correction automatique de réponses libres complexes.

## 7. Critères d'acceptation
Un élève peut accéder au site sans compte, choisir Première ou Terminale, consulter les contenus correspondants, réaliser un exercice ou quiz, lire une correction expliquée et retrouver sa progression sur le même navigateur. L'ensemble des parcours essentiels doit être confortable sur smartphone et adapté aux écrans plus larges.
