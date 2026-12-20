/**
 * Salottino – Panettone-Vorbestellungen → Google-Tabelle
 * ------------------------------------------------------------------
 * Dieses Skript gehört in die Google-Tabelle (Erweiterungen → Apps Script).
 * Anleitung: tools/panettone-tabelle/ANLEITUNG.md im Website-Repo.
 *
 * 1× ausführen: einrichten()  → legt die Blätter "Riepilogo" und "Ordini" an
 * Dann als Web-App bereitstellen → die /exec-Adresse kommt in
 * src/content/panettone.ts (ORDER_SHEET_URL).
 */

// ── KONFIGURATION ── muss zu src/content/panettone.ts passen ─────────
const STAGIONE = 2027;
const SORTEN = [
  // [ID aus der Website, Beschriftung in der Tabelle]
  ['devivo-klassisch', 'De Vivo – Classico'],
  ['devivo-creme', 'De Vivo – Con crema'],
  ['tiri-klassisch', 'Tiri – Classico'],
  ['tiri-andere', 'Tiri – Altro gusto'],
  ['boella-creme', 'Boella – Con crema'],
];
// ─────────────────────────────────────────────────────────────────────

const BLATT_ORDINI = 'Ordini';
const BLATT_RIEPILOGO = 'Riepilogo';

// Spalten im Blatt "Ordini": Nr | Data | Nome | <Sorten…> | Nota | Fonte | Confermato
const COL_NR = 1;
const COL_DATA = 2;
const COL_NOME = 3;
const COL_SORTE_START = 4;
const COL_NOTA = COL_SORTE_START + SORTEN.length;
const COL_FONTE = COL_NOTA + 1;
const COL_CONFERMATO = COL_FONTE + 1;

/** Nimmt eine Bestellung von der Website entgegen. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const items = d.items || {};
    const qty = SORTEN.map(function (s) {
      const n = Math.floor(Number(items[s[0]]) || 0);
      return n > 0 ? Math.min(n, 50) : '';
    });
    if (!qty.some(function (n) { return n !== ''; })) {
      return antwort({ ok: false, error: 'vuoto' });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(BLATT_ORDINI);
    const row = [
      sauber(d.id, 10),
      new Date(),
      sauber(d.name, 80),
    ].concat(qty, [
      sauber(d.bemerkung, 300),
      d.quelle === 'Eva' ? 'Eva' : 'Sito',
      false,
    ]);
    sheet.appendRow(row);
    sheet.getRange(sheet.getLastRow(), COL_CONFERMATO).insertCheckboxes();
    return antwort({ ok: true });
  } catch (err) {
    return antwort({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Zum Testen im Browser: zeigt nur, dass die Web-App läuft. */
function doGet() {
  return antwort({ ok: true, info: 'Salottino Panettone ' + STAGIONE });
}

/** EINMAL ausführen: richtet die Tabelle ein. */
function einrichten() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  // Schweiz: Komma als Trennzeichen in Formeln (bei it_IT/de_DE wäre es ";" → #ERROR!)
  ss.setSpreadsheetLocale('de_CH');

  // ── Blatt "Ordini" ──
  let ordini = ss.getSheetByName(BLATT_ORDINI);
  if (ordini && ordini.getLastRow() > 1) {
    throw new Error('Ci sono già ordini nella tabella – non sovrascrivo nulla.');
  }
  if (!ordini) ordini = ss.insertSheet(BLATT_ORDINI);
  ordini.clear();
  ordini.clearConditionalFormatRules();

  const header = ['N.', 'Data', 'Nome']
    .concat(SORTEN.map(function (s) { return s[1]; }), ['Nota', 'Fonte', 'Confermato']);
  ordini.getRange(1, 1, 1, header.length).setValues([header])
    .setFontWeight('bold').setBackground('#552E0B').setFontColor('#FFFFFF').setWrap(true)
    .setVerticalAlignment('middle');
  ordini.setFrozenRows(1);
  ordini.setFrozenColumns(COL_NOME);
  ordini.setRowHeight(1, 42);
  ordini.getRange('B:B').setNumberFormat('dd.MM. HH:mm');
  ordini.setColumnWidth(COL_NR, 70);
  ordini.setColumnWidth(COL_DATA, 95);
  ordini.setColumnWidth(COL_NOME, 140);
  for (let i = 0; i < SORTEN.length; i++) {
    ordini.setColumnWidth(COL_SORTE_START + i, 90);
    ordini.getRange(1, COL_SORTE_START + i, 1000, 1).setHorizontalAlignment('center');
  }
  ordini.setColumnWidth(COL_NOTA, 220);
  ordini.setColumnWidth(COL_FONTE, 60);
  ordini.setColumnWidth(COL_CONFERMATO, 95);
  ordini.getRange(1, COL_CONFERMATO, 1000, 1).setHorizontalAlignment('center');

  // Farben: gelb = nuovo (non ancora confermato), grün = confermato
  const conf = colonna(COL_CONFERMATO);
  const area = ordini.getRange(2, 1, 999, header.length);
  ordini.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=$' + conf + '2').setBackground('#E3F4E1')
      .setRanges([area]).build(),
    // (keine Trennzeichen in diesen Formeln → funktioniert in jeder Spracheinstellung)
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=$A2<>""').setBackground('#FFF4CC')
      .setRanges([area]).build(),
  ]);

  // ── Blatt "Riepilogo" (für das Handy: schmal, grosse Zahlen) ──
  let rie = ss.getSheetByName(BLATT_RIEPILOGO);
  if (!rie) rie = ss.insertSheet(BLATT_RIEPILOGO, 0);
  rie.clear();
  const confCol = "Ordini!$" + conf + "$2:$" + conf;

  rie.getRange('A1').setValue('🎄 Panettone ' + STAGIONE)
    .setFontSize(20).setFontWeight('bold').setFontColor('#552E0B');
  rie.getRange('A3:C3').setValues([['Gusto', 'Confermati', 'Richiesti']])
    .setFontWeight('bold').setBackground('#552E0B').setFontColor('#FFFFFF');

  // Formeln IMMER mit setFormulas setzen: dort gilt englische Schreibweise mit Kommas,
  // unabhängig von der Spracheinstellung der Tabelle (setValues würde sie lokal lesen).
  const nomi = SORTEN.map(function (s) { return [s[1]]; });
  const formule = SORTEN.map(function (s, i) {
    const c = colonna(COL_SORTE_START + i);
    const col = 'Ordini!' + c + '2:' + c;
    return ['=SUMIFS(' + col + ',' + confCol + ',TRUE)', '=SUM(' + col + ')'];
  });
  rie.getRange(4, 1, nomi.length, 1).setValues(nomi);
  rie.getRange(4, 2, formule.length, 2).setFormulas(formule);
  const rows = nomi;

  const totRow = 4 + rows.length;
  rie.getRange(totRow, 1).setValue('TOTALE');
  rie.getRange(totRow, 2, 1, 2).setFormulas([[
    '=SUM(B4:B' + (totRow - 1) + ')', '=SUM(C4:C' + (totRow - 1) + ')',
  ]]);
  rie.getRange(totRow, 1, 1, 3).setFontWeight('bold').setBorder(true, null, null, null, null, null);

  rie.getRange(totRow + 2, 1, 2, 1).setValues([['Ordini da confermare'], ['Ordini totali']]);
  rie.getRange(totRow + 2, 2, 2, 1).setFormulas([
    ['=COUNTIFS(Ordini!A2:A,"<>",' + confCol + ',FALSE)'],
    ['=COUNTA(Ordini!A2:A)'],
  ]);
  rie.getRange(totRow + 2, 1, 1, 2).setFontColor('#B26B00').setFontWeight('bold');

  rie.getRange(3, 1, totRow + 1, 3).setFontSize(14);
  rie.getRange(totRow + 2, 1, 2, 2).setFontSize(14);
  rie.getRange('B:C').setHorizontalAlignment('center');
  rie.setColumnWidth(1, 190);
  rie.setColumnWidth(2, 105);
  rie.setColumnWidth(3, 95);
  rie.getRange(totRow + 5, 1).setValue('«Confermati» = spuntati nella lista Ordini. «Richiesti» = tutti, anche non confermati.')
    .setFontSize(10).setFontColor('#777777').setWrap(true);
  rie.getRange(totRow + 5, 1, 1, 3).merge();

  // Standard-"Tabellenblatt1" entfernen, falls leer
  ['Foglio1', 'Sheet1', 'Tabellenblatt1'].forEach(function (n) {
    const s = ss.getSheetByName(n);
    if (s && s.getLastRow() === 0 && ss.getSheets().length > 2) ss.deleteSheet(s);
  });
  ss.setActiveSheet(rie);
}

// ── Hilfsfunktionen ──
function antwort(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Text kürzen, Zeilenumbrüche entfernen, Formeln verhindern (=, +, -, @). */
function sauber(v, max) {
  let t = String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').trim().slice(0, max);
  if (/^[=+\-@]/.test(t)) t = "'" + t;
  return t;
}

function colonna(n) {
  let s = '';
  while (n > 0) {
    const m = (n - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}
