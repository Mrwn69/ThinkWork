# ThinkWork — Cahier des charges

**Version : 1.1 — MVP**

## 1. Contexte
ThinkWork est une plateforme web gratuite d'aide aux révisions. La première version se concentre exclusivement sur les mathématiques pour les élèves de Première et de Terminale. Le site est conçu en mobile-first : smartphone prioritaire pour le design, la navigation et les interactions, puis adaptation aux tablettes et ordinateurs.

## 2. Objectifs
- Proposer des cours de mathématiques pour Première et Terminale.
- Permettre de s'entraîner avec des exercices et quiz.
- Afficher des corrections détaillées et pédagogiques.
- Retrouver facilement les chapitres et contenus.
- Afficher une progression enregistrée localement, sans compte.
- Offrir une expérience simple et confortable sur smartphone.

## 3. Public et accès
Public : élèves de Première et Terminale. Accès libre, sans inscription ni connexion. Les résultats restent dans le navigateur et ne sont pas synchronisés entre appareils.

## 4. Périmètre fonctionnel
Accueil, choix du niveau, chapitres de mathématiques, cours avec méthodes et formules, exercices à réponse saisie, quiz/QCM, corrections avec score et explications, recherche simple, ressources associées et progression locale.

## 5. Hors périmètre
Autres matières, collège et Seconde, comptes, espace professeur avancé, classement public, réseau social, synchronisation multi-appareils et correction automatique de réponses libres complexes. Ces éléments pourront être étudiés après le MVP.

## 6. Contraintes techniques
Stack imposée : Vite.js, React.js, Tailwind CSS, Node.js, Supabase PostgreSQL, Netlify et GitHub. Le backend Node.js sera exécuté via Netlify Functions lorsque des opérations serveur seront nécessaires.

## 7. Contraintes UX et design
- Mobile-first obligatoire.
- Couleurs claires, bleu et blanc.
- Style moderne, scolaire et épuré.
- Navigation courte et simple sur téléphone.
- Boutons et zones tactiles confortables.
- Formules lisibles sur petit écran.
- Pas de débordement horizontal du contenu courant.
- Adaptation aux écrans plus larges.
- Accessibilité de base : contraste, focus clavier, libellés et alternatives textuelles.

## 8. Sécurité et confidentialité
Aucun compte élève. Ne collecter aucune donnée personnelle inutile. Progression locale avec possibilité d'effacement. Protéger Supabase avec RLS. Ne jamais exposer de clé secrète ou service_role dans le navigateur ou GitHub. Autoriser publiquement uniquement la lecture des contenus publiés. Vérifier les droits d'utilisation des ressources.

## 9. Livrables
Documentation : les quatre fichiers Markdown déjà présents dans le dépôt. Application React/Vite configurée, interface mobile-first, base Supabase adaptée, exercices et quiz, tests et déploiement Netlify.

## 10. Plan prévisionnel
1. Valider les quatre documents et le périmètre MVP.
2. Définir l'architecture et initialiser Vite/React/Tailwind.
3. Construire les fondations responsive et la navigation mobile.
4. Créer l'accueil et le choix du niveau.
5. Créer les pages chapitres et cours avec rendu des formules.
6. Ajouter exercices, quiz et corrections.
7. Ajouter recherche et progression locale.
8. Configurer Supabase et les fonctions serveur nécessaires.
9. Tester sur mobile, tablette et ordinateur.
10. Déployer sur Netlify.

Chaque étape doit être vérifiée avant de passer à la suivante.

## 11. Critères de réussite
Première et Terminale sont les seuls niveaux proposés ; seuls les contenus de mathématiques sont présents ; les élèves accèdent sans compte ; cours et formules sont lisibles sur smartphone ; exercices, quiz et corrections fonctionnent ; progression locale conservée et effaçable ; navigation adaptée aux écrans mobiles et larges ; déploiement Netlify fonctionnel.

## 12. Risques
| Risque | Mesure |
|---|---|
| Trop de chapitres à produire | Publier progressivement et indiquer les contenus disponibles |
| Formules difficiles à lire | Tester le rendu sur petits écrans |
| Correction automatique complexe | Commencer par des réponses faciles à vérifier |
| Progression perdue sur un autre appareil | Expliquer l'absence de synchronisation |
| Interface mobile encombrée | Une action principale par écran et tests smartphone |
| Mauvaise configuration de la base | Tester RLS avant publication |

## 13. Validation
Cette version 1.1 remplace le périmètre initial plus large : **mathématiques uniquement, Première et Terminale, conception mobile-first**. La documentation doit être relue et validée avant le début du développement.
