function ajouterArticle(pin, id, nom, qte, prix, cat) {
  const ss = getContext(pin);
  ss.getSheetByName('Inventaire').appendRow([id, String(nom), Number(qte), Number(prix), String(cat || 'Autres')]);
}

function modifierArticle(pin, id, nom, qte, prix, cat) {
  const ss = getContext(pin);
  const sInv = ss.getSheetByName('Inventaire');
  const d = sInv.getRange('A2:E500').getValues();
  let ancienNom = null;

  for (let i = 0; i < d.length; i++) {
    const cellId = d.at(i).at(0);
    if (!cellId) break;
    if (String(cellId) === String(id)) {
      ancienNom = String(d.at(i).at(1));
      const newCat = cat !== undefined ? String(cat) : String(d.at(i).at(4) || 'Autres');
      sInv.getRange(i + 2, 2, 1, 4).setValues([[String(nom), Number(qte), Number(prix), newCat]]);
      break;
    }
  }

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

function supprimerArticle(pin, id) {
  const ss = getContext(pin);
  const s = ss.getSheetByName('Inventaire');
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

function ajouterEmoticone(pin, emoji, motsCles) {
  const ss = getContext(pin);
  getEmojiSheet(ss).appendRow([String(emoji).trim(), String(motsCles || '').trim()]);
}

function supprimerEmoticone(pin, emoji) {
  const ss = getContext(pin);
  const s = getEmojiSheet(ss);
  const d = s.getRange('A2:A100').getValues();
  for (let i = 0; i < d.length; i++) {
    if (!d.at(i).at(0)) break;
    if (String(d.at(i).at(0)).trim() === String(emoji).trim()) {
      s.deleteRow(i + 2);
      break;
    }
  }
}

function getCatalogueEmoticones() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('unicode_fr_emojis_v4');
  if (cached) return JSON.parse(cached);

  const url = 'https://cdn.' + 'jsdelivr.net/npm/emojibase-data@15/fr/compact.json';
  const resp = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (resp.getResponseCode() !== 200) {
    throw new Error('HTTP ' + resp.getResponseCode());
  }

  const raw = JSON.parse(resp.getContentText());
  const list = raw
    .filter(x => x.unicode && x.label && x.group !== 2)
    .map(x => ({
      e: x.unicode,
      k: [x.label, ...(x.tags || []).slice(0, 3)].join(' ')
    }));

  try {
    if (list.length > 0) {
      cache.put('unicode_fr_emojis_v4', JSON.stringify(list), 21600);
    }
  } catch (e) {}

  return list;
}
