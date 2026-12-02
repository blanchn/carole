function creerEvenement(pin, nom, date) {
  const ss = getContext(pin);
  getEvtSheet(ss).appendRow([String(nom), String(date)]);
}

function modifierDateEvenement(pin, nom, date) {
  const ss = getContext(pin);
  const s = getEvtSheet(ss);
  const d = s.getRange('A2:A200').getValues();
  for (let i = 0; i < d.length; i++) {
    const cellNom = d.at(i).at(0);
    if (!cellNom) break;
    if (String(cellNom) === String(nom)) {
      s.getRange(i + 2, 2).setValue(String(date));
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
  const sVnt = ss.getSheetByName('Ventes');
  const sInv = ss.getSheetByName('Inventaire');
  const tz = ss.getSpreadsheetTimeZone();

  const v = sVnt.getRange('A2:C1000').getValues();
  for (let i = v.length - 1; i >= 0; i--) {
    const r = v.at(i);
    if (!r.at(0)) continue;
    const dCell = r.at(0) instanceof Date ? Utilities.formatDate(r.at(0), tz, 'yyyy-MM-dd HH:mm') : String(r.at(0));
    if (dCell === dateStr && String(r.at(1)) === evt && String(r.at(2)) === nomArticle) {
      sVnt.deleteRow(i + 2);
      break;
    }
  }

  const d = sInv.getRange('B2:C500').getValues();
  for (let i = 0; i < d.length; i++) {
    const r = d.at(i);
    if (!r.at(0)) break;
    if (String(r.at(0)) === String(nomArticle)) {
      sInv.getRange(i + 2, 3).setValue(Number(r.at(1)) + 1);
      break;
    }
  }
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
