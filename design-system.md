# ThinkWork — Design system

**Version : 1.1 — MVP mobile-first**
**Périmètre : mathématiques, Première et Terminale**

## 1. Principes UX
Concevoir d'abord pour smartphone, puis adapter aux tablettes et ordinateurs. L'interface doit être claire, rapide et rassurante, avec une action principale identifiable par écran, une navigation courte, des contenus découpés et des formules lisibles.

## 2. Palette
| Rôle | Couleur | Code |
|---|---|---|
| Principale | Bleu | #2563EB |
| Bleu clair | Mise en avant | #DBEAFE |
| Bleu très clair | Fond doux | #EFF6FF |
| Fond général | Blanc bleuté | #F8FAFC |
| Cartes | Blanc | #FFFFFF |
| Texte principal | Bleu nuit | #172554 |
| Texte secondaire | Gris ardoise | #64748B |
| Bordures | Gris clair | #E2E8F0 |
| Succès | Vert | #15803D |
| Erreur | Rouge | #B91C1C |

Succès et erreurs doivent toujours être accompagnés d'un texte ou d'une icône, jamais indiqués par la couleur seule.

## 3. Typographie et formules
- Inter ou police système sans empattement.
- Titres hiérarchisés, paragraphes courts et interligne confortable.
- Formules rendues avec une bibliothèque adaptée, par exemple KaTeX ou MathJax (choix à confirmer).
- Les formules longues ne doivent pas casser la mise en page mobile.

## 4. Composants
- Cartes blanches, bordure fine, coins arrondis de 12 à 16 px.
- Bouton principal bleu, bouton secondaire clair.
- Zones tactiles recommandées d'au moins 44 × 44 px.
- Champs de réponse larges, libellés toujours visibles.
- États focus, actif, désactivé et chargement visibles.
- Quiz avec questions bien séparées, indicateur d'avancement et choix faciles à toucher.

## 5. UX mobile-first
### Smartphone
- Mise en page en une colonne.
- Navigation compacte et facile à atteindre au pouce.
- Boutons et réponses espacés.
- Filtres simples, sans panneaux complexes.
- Prévoir le clavier virtuel pour les réponses mathématiques.
- Éviter les fenêtres modales encombrantes.
- Aucun défilement horizontal pour le contenu courant.

### Tablette et ordinateur
- Deux colonnes uniquement lorsque cela améliore la lecture.
- Largeur de contenu maîtrisée sur grand écran.
- Ne pas simplement étirer la maquette mobile.

## 6. Parcours principal
1. Ouvrir ThinkWork.
2. Choisir Première ou Terminale.
3. Choisir un chapitre.
4. Consulter le cours.
5. Faire un exercice ou quiz.
6. Lire la correction.
7. Consulter sa progression ou continuer.

## 7. Écrans
- Accueil : bienvenue, accès Première et Terminale, reprise des révisions.
- Niveau : liste des chapitres disponibles.
- Cours : repères du niveau et chapitre, sections courtes, exemples, bouton vers les exercices.
- Exercice/quiz : consigne visible, réponse confortable, progression claire.
- Correction : score, explications, actions recommencer et retour au chapitre.

## 8. Accessibilité et ton
Contrastes suffisants, navigation clavier, focus visible, libellés explicites, textes alternatifs, réduction des animations et taille de texte confortable. Ton simple, encourageant et direct, adapté aux lycéens.

La direction visuelle conserve le choix validé : couleurs claires, bleu et blanc, style moderne et scolaire. Une première maquette mobile permettra d'affiner les détails.
