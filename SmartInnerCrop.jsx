// Photoshop Script: Smart Inner Crop (Ultimate Batch Version)
// Auteur: Pixelblank
// SILENCE TOTAL : La fenêtre ne s'ouvre QUE si vous tenez la touche MAJ (Shift) enfoncée.

var SETTINGS_ID = "SmartCrop_User_Settings";
var margin = 2; // Valeur par défaut

// 1. Récupérer la dernière valeur enregistrée
try {
    var desc = app.getCustomOptions(SETTINGS_ID);
    margin = parseInt(desc.getString(stringIDToTypeID("margin")));
} catch (e) {}

// 2. Détection de la touche MAJ (Shift)
// On n'affiche le prompt que si MAJ est enfoncé OU si aucune valeur n'est enregistrée
var isShiftPressed = ScriptUI.environment.keyboardState.shiftKey;

if (isShiftPressed || isNaN(margin)) {
    var marginInput = prompt("Entrez le retrait intérieur (en pixels) :\n(Cette fenêtre ne s'affichera plus pendant les Batchs)", isNaN(margin) ? "2" : margin);
    if (marginInput !== null) {
        margin = parseInt(marginInput);
        if (isNaN(margin)) margin = 0;
        
        // Sauvegarder la valeur pour les prochaines fois
        var saveDesc = new ActionDescriptor();
        saveDesc.putString(stringIDToTypeID("margin"), margin.toString());
        app.putCustomOptions(SETTINGS_ID, saveDesc, true);
    }
}

// 3. Exécution du crop (Silencieux)
if (app.documents.length > 0) {
    var doc = app.activeDocument;
    
    if (doc.activeLayer.isBackgroundLayer) {
        doc.activeLayer.name = "Layer 0";
        doc.activeLayer.isBackgroundLayer = false;
    }

    var hasSelection = false;
    var selectionBounds;
    try {
        selectionBounds = doc.selection.bounds;
        hasSelection = true;
    } catch (e) {
        hasSelection = false;
    }

    if (hasSelection) {
        var newBounds = [
            selectionBounds[0] + margin, 
            selectionBounds[1] + margin, 
            selectionBounds[2] - margin, 
            selectionBounds[3] - margin
        ];
        doc.crop(newBounds);
        doc.selection.deselect();
    } else {
        try { doc.trim(0, true, true, true, true); } catch (e) {
            try { doc.trim(1, true, true, true, true); } catch (e2) {}
        }
        if (margin > 0) {
            var newWidth = doc.width - (margin * 2);
            var newHeight = doc.height - (margin * 2);
            doc.resizeCanvas(newWidth, newHeight, AnchorPosition.MIDDLECENTER);
        }
    }
}
