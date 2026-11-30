function ajouterCategorie(nom) {
  const s = getCatSheet(getSS());
  if (s) s.appendRow([String(nom).trim()]);
}

function supprimerCategorie(nom) {
  const s = getCatSheet(getSS());
  if (!s) return;
  const d = s.getRange('A2:A100').getValues();
  for (let i = 0; i < d.length; i++) {
    const val = d.at(i).at(0);
    if (!val) break;
    if (String(val).trim() === String(nom).trim()) {
      s.deleteRow(i + 2);
      break;
    }
  }
}
