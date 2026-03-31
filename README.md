# Photoshop Smart Inner Crop

Un script intelligent pour Adobe Photoshop permettant de rogner automatiquement les images (Trim) ou de rogner sur une sélection, tout en appliquant un retrait intérieur (padding négatif) paramétrable.

## Caractéristiques
- **Smart Detection** : Rogne sur la sélection active si elle existe, sinon effectue un rognage automatique (Trim) basé sur la transparence ou la couleur du pixel en haut à gauche.
- **Retrait Intérieur** : Permet de "mordre" de quelques pixels à l'intérieur du bord (idéal pour nettoyer des bordures imparfaites).
- **Batch Ready** : Détecte automatiquement s'il est lancé dans un processus par lot (Action/Batch) pour ne pas afficher de fenêtre de dialogue et travailler en silence.
- **Mémoire** : Se souvient de la dernière valeur de retrait saisie.
- **Contrôle Manuel** : Tenez la touche **MAJ (Shift)** enfoncée au lancement pour forcer l'affichage de la fenêtre de réglage.

## Installation
1. Téléchargez le fichier `SmartInnerCrop.jsx` (ou renommez le `.txt` en `.jsx`).
2. Placez-le dans le dossier des scripts de Photoshop :
   - **Windows** : `C:\Program Files\Adobe\Adobe Photoshop [Version]\Presets\Scripts\`
   - **macOS** : `/Applications/Adobe Photoshop [Version]/Presets/Scripts/`
3. Relancez Photoshop.

## Utilisation
- **Via le menu** : `Fichier > Scripts > SmartInnerCrop`
- **Via une Action** : Enregistrez une nouvelle action et insérez l'exécution du script dedans.
- **Astuce** : Pour changer la valeur de retrait, maintenez **Shift** en lançant le script.

---
Auteur : [pixelblank](https://github.com/pixelblank)
