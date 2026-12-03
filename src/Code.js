function getContext(pin) {
  const cleanPin = String(pin || '').trim();
  if (!cleanPin) throw new Error('Accès refusé : clé secrète manquante.');

  const masterId = PropertiesService.getScriptProperties().getProperty('MASTER_SHEET_ID');
  if (!masterId) throw new Error('Configuration serveur manquante (MASTER_SHEET_ID).');

  const masterSS = SpreadsheetApp.openById(masterId);
  const sheet = masterSS.getSheetByName('Tenants') || masterSS.getSheets().at(0);
  const rows = sheet.getRange('A2:D200').getValues();

  for (let i = 0; i < rows.length; i++) {
    const rowPin = String(rows.at(i).at(0) || '').trim();
    if (!rowPin) break;
    if (rowPin === cleanPin) {
      const sheetId = String(rows.at(i).at(1) || '').trim();
      const actif = String(rows.at(i).at(3) || 'OUI').trim().toUpperCase();
      if (actif === 'NON') throw new Error('Accès suspendu pour ce compte.');
      if (!sheetId) throw new Error('Feuille de données non configurée.');
      return SpreadsheetApp.openById(sheetId);
    }
  }

  throw new Error('Accès refusé : clé secrète invalide.');
}

function doGet(e) {
  const t = HtmlService.createTemplateFromFile('Index');
  t.urlPin = (e && e.parameter && e.parameter.pin) ? String(e.parameter.pin).trim() : '';
  t.parentUrl = (e && e.parameter && (e.parameter.parentUrl || e.parameter.url)) ? String(e.parameter.parentUrl || e.parameter.url).trim() : '';
  t.iconUrl = (e && e.parameter && e.parameter.icon) ? String(e.parameter.icon).trim() : '';
  return t.evaluate()
    .setTitle('Gestion de Marché')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function getDepSheet(ss) {
  let s = ss.getSheetByName('Dépenses');
  if (!s) {
    s = ss.insertSheet('Dépenses');
    s.appendRow(['Date', 'Événement', 'Description', 'Montant']);
  }
  return s;
}

function getEvtSheet(ss) {
  return ss.getSheetByName('Événements') || ss.getSheetByName('Evenements');
}

function getCatSheet(ss) {
  return ss.getSheetByName('Catégories') || ss.getSheetByName('Categories');
}

function getConfig(ss) {
  const s = ss.getSheetByName('Configuration');
  if (!s) return { titre: 'Gestion de Marché', taxesIncluses: false, appUrl: '' };
  const titre = String(s.getRange('B2').getValue() || 'Gestion de Marché').trim();
  const taxVal = String(s.getRange('B3').getValue() || '').trim().toUpperCase();
  const appUrl = String(s.getRange('B5').getValue() || '').trim();
  return {
    titre,
    taxesIncluses: (taxVal === 'OUI' || taxVal === 'YES' || taxVal === 'TRUE'),
    appUrl
  };
}

function getEmojiSheet(ss) {
  let s = ss.getSheetByName('Émoticônes');
  if (!s) {
    s = ss.insertSheet('Émoticônes');
    s.appendRow(['Émoticône', 'Mots-clés']);
    const defaults = [
      ['🧶', 'tricot laine'], ['🧵', 'couture fil'], ['👜', 'sac pochette'], ['🎀', 'mode cheveux'],
      ['🕯️', 'bougie cire'], ['🧼', 'savon bain'], ['💍', 'bijou'], ['🪵', 'bois'],
      ['🏺', 'poterie ceramique'], ['🍯', 'miel gourmet'], ['🍁', 'erable'], ['🍪', 'patisserie'],
      ['🎁', 'cadeau'], ['🎄', 'noel'], ['✨', 'special']
    ];
    s.getRange(2, 1, defaults.length, 2).setValues(defaults);
  }
  return s;
}

function setTaxesIncluses(pin, actif) {
  const ss = getContext(pin);
  let s = ss.getSheetByName('Configuration') || ss.getSheetByName('Config');
  if (!s) {
    s = ss.insertSheet('Configuration');
    s.getRange('A1:B3').setValues([
      ['Paramètre', 'Valeur'],
      ['Titre', 'Gestion de Marché'],
      ['Taxes incluses', actif ? 'OUI' : 'NON']
    ]);
  } else {
    s.getRange('A3').setValue('Taxes incluses');
    s.getRange('B3').setValue(actif ? 'OUI' : 'NON');
  }
}

function getData(pin) {
  const ss = getContext(pin);
  const { titre, taxesIncluses, appUrl } = getConfig(ss);

  const t0 = Date.now();
  const tz = ss.getSpreadsheetTimeZone();

  const inv = ss.getSheetByName('Inventaire').getRange('A2:E500').getValues();
  const evt = getEvtSheet(ss).getRange('A2:C200').getValues();
  const vnt = ss.getSheetByName('Ventes').getRange('A2:E1000').getValues();
  const dep = getDepSheet(ss).getRange('A2:D1000').getValues();
  const catSheet = getCatSheet(ss);
  const catRaw = catSheet ? catSheet.getRange('A2:A100').getValues() : [];

  const categories = [];
  for (let i = 0; i < catRaw.length; i++) {
    const val = catRaw.at(i).at(0);
    if (!val) break;
    categories.push(String(val).trim());
  }

  const inventaire = [];
  for (let i = 0; i < inv.length; i++) {
    const r = inv.at(i);
    if (!r.at(0) && !r.at(1)) break;
    if (r.at(0) !== '') {
      inventaire.push({
        id: r.at(0),
        nom: String(r.at(1) || ''),
        qte: Number(r.at(2)) || 0,
        prix: Number(r.at(3)) || 0,
        cat: String(r.at(4) || 'Autres').trim()
      });
    }
  }

  const evenements = [];
  for (let i = 0; i < evt.length; i++) {
    const r = evt.at(i);
    if (!r.at(0)) break;
    evenements.push({
      nom: String(r.at(0)),
      date: r.at(1) instanceof Date ? Utilities.formatDate(r.at(1), tz, 'yyyy-MM-dd') : String(r.at(1) || ''),
      fondCaisse: Number(r.at(2)) || 0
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
      prix: Number(r.at(3)) || 0,
      paiement: String(r.at(4) || 'Comptant').trim()
    });
  }

  const depenses = [];
  for (let i = 0; i < dep.length; i++) {
    const r = dep.at(i);
    if (!r.at(0)) break;
    depenses.push({
      date: r.at(0) instanceof Date ? Utilities.formatDate(r.at(0), tz, 'yyyy-MM-dd HH:mm') : String(r.at(0) || ''),
      evenement: String(r.at(1) || ''),
      description: String(r.at(2) || ''),
      montant: Number(r.at(3)) || 0
    });
  }

  const emoRaw = getEmojiSheet(ss).getRange('A2:B100').getValues();
  const emoticones = [];
  for (let i = 0; i < emoRaw.length; i++) {
    const r = emoRaw.at(i);
    if (!r.at(0)) break;
    emoticones.push({
      e: String(r.at(0)).trim(),
      k: String(r.at(1) || '').trim()
    });
  }

  return { inventaire, evenements, ventes, depenses, categories, emoticones, titre, taxesIncluses, appUrl, perf: Date.now() - t0 };
}
