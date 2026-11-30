const SHEET_ID = '1QleXnI-SSM3nKTwIsPMhML8Ew2KrDViPInCJ9ZLsVTY';

function getSS() {
  return SHEET_ID !== '1QleXnI-SSM3nKTwIsPMhML8Ew2KrDViPInCJ9ZLsVTY'
    ? SpreadsheetApp.openById(SHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
}

function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Création Couture de Carole')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function getEvtSheet(ss) {
  return ss.getSheetByName('Événements') || ss.getSheetByName('Evenements');
}

function getData() {
  const t0 = Date.now();
  const ss = getSS();
  const tz = ss.getSpreadsheetTimeZone();

  const inv = ss.getSheetByName('Inventaire').getRange('A2:D500').getValues();
  const evt = getEvtSheet(ss).getRange('A2:B200').getValues();
  const vnt = ss.getSheetByName('Ventes').getRange('A2:D1000').getValues();

  const inventaire = [];
  for (let i = 0; i < inv.length; i++) {
    const r = inv.at(i);
    if (!r.at(0) && !r.at(1)) break;
    if (r.at(0) !== '') {
      inventaire.push({
        id: r.at(0),
        nom: String(r.at(1) || ''),
        qte: Number(r.at(2)) || 0,
        prix: Number(r.at(3)) || 0
      });
    }
  }

  const evenements = [];
  for (let i = 0; i < evt.length; i++) {
    const r = evt.at(i);
    if (!r.at(0)) break;
    evenements.push({
      nom: String(r.at(0)),
      date: r.at(1) instanceof Date ? Utilities.formatDate(r.at(1), tz, 'yyyy-MM-dd') : String(r.at(1) || '')
    });
  }

  const ventes = [];
  for (let i = 0; i < vnt.length; i++) {
    const r = vnt.at(i);
    if (!r.at(0)) break;
    ventes.push({
      row: i + 2,
      date: r.at(0) instanceof Date ? Utilities.formatDate(r.at(0), tz, 'yyyy-MM-dd HH:mm') : String(r.at(0) || ''),
      evenement: String(r.at(1) || ''),
      article: String(r.at(2) || ''),
      prix: Number(r.at(3)) || 0
    });
  }

  return { inventaire, evenements, ventes, perf: Date.now() - t0 };
}

// 4 paramètres exacts : id, nom, qte, prix
function ajouterArticle(id, nom, qte, prix) {
  getSS().getSheetByName('Inventaire').appendRow([id, String(nom), Number(qte), Number(prix)]);
}

function modifierArticle(id, nom, qte, prix) {
  const ss = getSS();
  const sInv = ss.getSheetByName('Inventaire');
  const d = sInv.getRange('A2:B500').getValues();
  let ancienNom = null;

  for (let i = 0; i < d.length; i++) {
    const cellId = d.at(i).at(0);
    if (!cellId) break;
    if (String(cellId) === String(id)) {
      ancienNom = String(d.at(i).at(1));
      sInv.getRange(i + 2, 2, 1, 3).setValues([[String(nom), Number(qte), Number(prix)]]);
      break;
    }
  }

  // Si le nom a changé, mettre à jour toutes les ventes correspondantes
  if (ancienNom && ancienNom !== String(nom)) {
    const sVnt = ss.getSheetByName('Ventes');
    const v = sVnt.getRange('C2:C1000').getValues();
    for (let j = 0; j < v.length; j++) {
      const cellArt = v.at(j).at(0);
      if (!cellArt) continue;
      if (String(cellArt) === ancienNom) {
        sVnt.getRange(j + 2, 3).setValue(String(nom));
      }
    }
  }
}

function supprimerArticle(id) {
  const s = getSS().getSheetByName('Inventaire');
  const d = s.getRange('A2:A500').getValues();
  for (let i = 0; i < d.length; i++) {
    const cellId = d.at(i).at(0);
    if (!cellId) break;
    if (String(cellId) === String(id)) {
      s.deleteRow(i + 2);
      break;
    }
  }
}

function creerEvenement(nom, date) {
  getEvtSheet(getSS()).appendRow([String(nom), String(date)]);
}

function modifierDateEvenement(nom, date) {
  const s = getEvtSheet(getSS());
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

function enregistrerVente(dateStr, evt, id, nomArticle, prix) {
  const ss = getSS();
  const sInv = ss.getSheetByName('Inventaire');
  const d = sInv.getRange('A2:C500').getValues();
  for (let i = 0; i < d.length; i++) {
    const r = d.at(i);
    if (!r.at(0)) break;
    if (String(r.at(0)) === String(id) && Number(r.at(2)) > 0) {
      sInv.getRange(i + 2, 3).setValue(Number(r.at(2)) - 1);
      ss.getSheetByName('Ventes').appendRow([String(dateStr), String(evt), String(nomArticle), Number(prix)]);
      break;
    }
  }
}

function annulerVente(dateStr, evt, nomArticle) {
  const ss = getSS();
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
      // Colonne 3 = Colonne C (Quantité)
      sInv.getRange(i + 2, 3).setValue(Number(r.at(1)) + 1);
      break;
    }
  }
}
