# Panettone-Vorbestellungen → Google-Tabelle

Jede Vorbestellung über die Website landet automatisch in einer Google-Tabelle.
Das Blatt **Riepilogo** zählt alles zusammen, das Blatt **Ordini** listet jede Bestellung.
Eva hakt **Confermato** an, sobald sie die Bestellung per WhatsApp bestätigt hat.

- **Confermati** = angehakte Bestellungen, die wirklich zählen
- **Richiesti** = alle, auch die, bei denen jemand nur auf den Knopf gedrückt
  und die WhatsApp dann vielleicht nicht abgeschickt hat

Gelb = noch nicht bestätigt, Grün = bestätigt.

---

## 1. Tabelle einrichten (ca. 5 Minuten)

Zuerst zum Testen mit dem eigenen Google-Konto, später mit Evas bzw. dem Salottino-Konto (siehe Schritt 4).

1. **sheets.new** öffnen → Tabelle benennen: `Panettone 2027 – Salottino`
2. Menü **Erweiterungen → Apps Script**
3. Den ganzen Inhalt im Editor löschen und den Inhalt von `Code.gs` (diese Mappe) einfügen → **Speichern** (Disketten-Symbol)
4. Oben in der Funktionsauswahl **einrichten** wählen → **Ausführen**
   - Google fragt nach Berechtigungen → Konto wählen
   - Meldung «Google hat diese App nicht überprüft» → **Erweitert** → **Weiter zu … (unsicher)** → **Zulassen**
     (das ist normal, es ist unser eigenes Skript)
   - Das Skript stellt die Tabelle auf Gebietsschema **Schweiz (de_CH)**, sonst zeigen die Formeln `#ERROR!`. Nicht auf Italienisch umstellen.
5. Zurück in der Tabelle: Es gibt jetzt die Blätter **Riepilogo** und **Ordini**.
6. Im Apps-Script-Editor oben rechts **Bereitstellen → Neue Bereitstellung**
   - Zahnrad → Typ **Web-App**
   - Ausführen als: **Ich**
   - Zugriff: **Jeder**
   - **Bereitstellen** → die **Web-App-URL** kopieren (endet auf `/exec`)
7. Die URL in `src/content/panettone.ts` bei `ORDER_SHEET_URL` eintragen, committen und deployen.

Test: Die `/exec`-URL im Browser öffnen → es muss `{"ok":true,...}` erscheinen.

> Wird `Code.gs` später geändert: **Bereitstellen → Bereitstellungen verwalten → Bearbeiten (Stift) → Version: Neue Version → Bereitstellen**. Die URL bleibt gleich.

---

## 2. Evas Handy

**Tabelle:** App **Google Sheets** installieren und mit dem Konto anmelden, dem die Tabelle gehört (oder die Tabelle für Evas Google-Konto mit Bearbeitungsrechten freigeben).
Die Tabelle in der App mit dem **Stern** markieren → sie ist dann immer oben unter «Markiert».

**Bestellungen selbst erfassen** (aus dem Laden, Telefon oder direkt über WhatsApp):
In Safari `salottino.ch/it/panettone?erfassen` öffnen → Teilen → **Zum Home-Bildschirm** → Name: `Registra ordine`.
Dort öffnet sich kein WhatsApp, die Bestellung geht nur in die Liste.

---

## 3. WhatsApp Business (in der App von Eva)

**Labels** (Einstellungen → Unternehmenstools → Labels):
- `Panettone 2027`
- `Confermato`

**Schnellantwort** (Einstellungen → Unternehmenstools → Schnellantworten), Kürzel `/panettone`:

> Ciao! 🎄 Puoi prenotare il tuo panettone qui: salottino.ch/panettone – ricevo subito la tua prenotazione su WhatsApp. Grazie!

(Wenn jemand direkt schreibt, tippt Eva `/panettone` und schickt den Link. Oder sie erfasst die Bestellung selbst über «Registra ordine».)

Alle Vorbestellungen in WhatsApp finden: In der Suche **«N. ordine»** oder **«Bestellnr.»** eingeben.

---

## 4. Übergabe an Eva

Am einfachsten richtet man die Tabelle direkt im Google-Konto von Salottino/Eva neu ein (Schritt 1, 5 Minuten),
trägt die neue `/exec`-URL ein und deployt. Die Test-Tabelle im eigenen Konto kann danach gelöscht werden.
Damit wir weiterhin helfen können: Tabelle für unser Konto mit **Bearbeiten** freigeben.

---

## 5. Nach der Saison / nächstes Jahr

- **Nach der Saison:** In der Datenschutzerklärung steht, dass die Daten nach der Saison gelöscht werden.
  → Im Blatt **Ordini** alle Zeilen ab Zeile 2 löschen (oder die ganze Tabelle löschen).
- **Nächstes Jahr:** Neue Tabelle mit Schritt 1 anlegen, in `Code.gs` `STAGIONE` anpassen,
  in `src/content/panettone.ts` Jahr, Frist und `ORDER_SHEET_URL` anpassen, `active: true` setzen.
- **Neue Sorte:** In `src/content/panettone.ts` **und** in `Code.gs` (`SORTEN`) mit derselben ID ergänzen,
  dann in einer frischen Tabelle `einrichten` ausführen (in einer Tabelle mit Bestellungen verweigert das Skript das absichtlich).
