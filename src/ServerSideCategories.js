function ajouterCategorie(nom) {
  const s = getCatSheet(getSS());
  if (s) s.appendRow([String(nom).trim()]);
}

function supprimerCategorie(nom) {
  const ss = getSS();
  const nomClean = String(nom).trim();
  const sCat = getCatSheet(ss);

  // 1. Supprime la catégorie de l'onglet Catégories
  if (sCat) {
    const d = sCat.getRange('A2:A100').getValues();
    for (let i = 0; i < d.length; i++) {
      const val = d.at(i).at(0);
      if (!val) break;
      if (String(val).trim() === nomClean) {
        sCat.deleteRow(i + 2);
        break;
      }
    }
  }

  // 2. Reclasse les articles de cette catégorie sous "Autres" (sans les supprimer)
  const sInv = ss.getSheetByName('Inventaire');
  if (sInv) {
    const inv = sInv.getRange('E2:E500').getValues();
    for (let j = 0; j < inv.length; j++) {
      const cellCat = inv.at(j).at(0);
      if (!cellCat) continue;
      if (String(cellCat).trim() === nomClean) {
        sInv.getRange(j + 2, 5).setValue('Autres');
      }
    }
  }
}

function renommerCategorie(ancienNom, nouveauNom) {
  const ss = getSS();
  const oldClean = String(ancienNom).trim();
  const newClean = String(nouveauNom).trim();
  if (!oldClean || !newClean || oldClean === newClean) return;

  // 1. Met à jour le nom dans l'onglet Catégories
  const sCat = getCatSheet(ss);
  if (sCat) {
    const d = sCat.getRange('A2:A100').getValues();
    for (let i = 0; i < d.length; i++) {
      const val = d.at(i).at(0);
      if (!val) break;
      if (String(val).trim() === oldClean) {
        sCat.getRange(i + 2, 1).setValue(newClean);
        break;
      }
    }
  }

  // 2. Met à jour tous les articles utilisant cette catégorie dans Inventaire
  const sInv = ss.getSheetByName('Inventaire');
  if (sInv) {
    const inv = sInv.getRange('E2:E500').getValues();
    for (let j = 0; j < inv.length; j++) {
      const cellCat = inv.at(j).at(0);
      if (!cellCat) continue;
      if (String(cellCat).trim() === oldClean) {
        sInv.getRange(j + 2, 5).setValue(newClean);
      }
    }
  }
}
