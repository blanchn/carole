function creerEvenement(pin, nom, dateStr, fondCaisse) {
  const ss = getContext(pin);
  getEvtSheet(ss).appendRow([String(nom), String(dateStr), Number(fondCaisse) || 0]);
}

function modifierDateEvenement(pin, nom, dateStr, fondCaisse) {
  const ss = getContext(pin);
  const s = getEvtSheet(ss);
  const d = s.getRange('A2:C200').getValues();
  for (let i = 0; i < d.length; i++) {
    const r = d.at(i);
    if (!r.at(0)) break;
    if (String(r.at(0)) === String(nom)) {
      s.getRange(i + 2, 2, 1, 2).setValues([[String(dateStr), Number(fondCaisse) || 0]]);
      break;
    }
  }
}

function enregistrerVente(pin, dateStr, evt, id, nomArticle, prix, paiement) {
  const ss = getContext(pin);
  const sInv = ss.getSheetByName('Inventaire');
  const d = sInv.getRange('A2:C500').getValues();
  for (let i = 0; i < d.length; i++) {
    const r = d.at(i);
    if (!r.at(0)) break;
    if (String(r.at(0)) === String(id) && Number(r.at(2)) > 0) {
      sInv.getRange(i + 2, 3).setValue(Number(r.at(2)) - 1);
      ss.getSheetByName('Ventes').appendRow([
        String(dateStr),
        String(evt),
        String(nomArticle),
        Number(prix),
        String(paiement || 'Comptant')
      ]);
      break;
    }
  }
}

function enregistrerVenteLibre(pin, dateStr, evt, description, prix, paiement, items) {
  const ss = getContext(pin);
  if (Array.isArray(items) && items.length > 0) {
    const sInv = ss.getSheetByName('Inventaire');
    const d = sInv.getRange('A2:C500').getValues();
    items.forEach(item => {
      for (let i = 0; i < d.length; i++) {
        const r = d.at(i);
        if (!r.at(0)) break;
        if (String(r.at(0)) === String(item.id)) {
          const newQte = Math.max(0, Number(r.at(2)) - (Number(item.qte) || 1));
          sInv.getRange(i + 2, 3).setValue(newQte);
          d.at(i)[2] = newQte;
          break;
        }
      }
    });
  }
  ss.getSheetByName('Ventes').appendRow([
    String(dateStr),
    String(evt),
    String(description),
    Number(prix),
    String(paiement || 'Comptant')
  ]);
}

function annulerVente(pin, dateStr, evt, nomArticle) {
  const ss = getContext(pin);
  const sV = ss.getSheetByName('Ventes');
  const dV = sV.getRange('A2:D5000').getValues();
  let deleted = false;

  for (let i = dV.length - 1; i >= 0; i--) {
    const r = dV.at(i);
    if (!r.at(0)) continue;
    const dCell = r.at(0) instanceof Date
      ? Utilities.formatDate(r.at(0), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm')
      : String(r.at(0)).slice(0, 16);

    if (dCell === String(dateStr).slice(0, 16) && String(r.at(1)) === String(evt) && String(r.at(2)) === String(nomArticle)) {
      sV.deleteRow(i + 2);
      deleted = true;
      break;
    }
  }

  if (!deleted) return;

  // Remettre en stock (1 article simple OU plusieurs articles si "Lot : ...")
  const itemsToRestore = [];
  const strArt = String(nomArticle || '');
  if (strArt.startsWith('Lot : ')) {
    strArt.slice(6).split(', ').forEach(part => {
      const m = part.match(/^(\d+)x\s+(.+)$/);
      if (m) itemsToRestore.push({ qte: Number(m[1]), nom: m[2].trim() });
    });
  } else {
    itemsToRestore.push({ qte: 1, nom: strArt });
  }

  const sInv = ss.getSheetByName('Inventaire');
  const dInv = sInv.getRange('A2:C500').getValues();
  itemsToRestore.forEach(item => {
    for (let i = 0; i < dInv.length; i++) {
      const r = dInv.at(i);
      if (!r.at(0)) break;
      if (String(r.at(1)).trim() === item.nom) {
        const newQte = (Number(r.at(2)) || 0) + item.qte;
        sInv.getRange(i + 2, 3).setValue(newQte);
        dInv.at(i)[2] = newQte;
        break;
      }
    }
  });
}

function basculerPaiementVente(pin, dateStr, evt, nomArticle, nouveauMode) {
  const ss = getContext(pin);
  const sV = ss.getSheetByName('Ventes');
  const d = sV.getRange('A2:E5000').getValues();

  for (let i = d.length - 1; i >= 0; i--) {
    const r = d.at(i);
    if (!r.at(0)) continue;
    const dCell = r.at(0) instanceof Date
      ? Utilities.formatDate(r.at(0), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm')
      : String(r.at(0)).slice(0, 16);

    if (dCell === String(dateStr).slice(0, 16) && String(r.at(1)) === String(evt) && String(r.at(2)) === String(nomArticle)) {
      sV.getRange(i + 2, 5).setValue(String(nouveauMode));
      break;
    }
  }
}

function ajouterDepense(pin, dateStr, evt, description, montant) {
  const ss = getContext(pin);
  getDepSheet(ss).appendRow([String(dateStr), String(evt), String(description), Number(montant) || 0]);
}

function supprimerDepense(pin, dateStr, evt, description) {
  const ss = getContext(pin);
  const sD = getDepSheet(ss);
  const d = sD.getRange('A2:D1000').getValues();
  for (let i = d.length - 1; i >= 0; i--) {
    const r = d.at(i);
    if (!r.at(0)) continue;
    const dCell = r.at(0) instanceof Date
      ? Utilities.formatDate(r.at(0), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm')
      : String(r.at(0)).slice(0, 16);

    if (dCell === String(dateStr).slice(0, 16) && String(r.at(1)) === String(evt) && String(r.at(2)) === String(description)) {
      sD.deleteRow(i + 2);
      break;
    }
  }
}
