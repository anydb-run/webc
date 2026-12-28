# Schaltfläche zum Wechseln der Sprache und Pop-up zur Auswahl im virtuellen Scrollen

Integrieren Sie die Sprachliste von `@i18n.site/lang` und kombinieren Sie sie mit `Box` und `Scroll`, um ein sprachwechselerlebnis ohne Neuladen der Seite zu ermöglichen.

Nach dem Klick auf die Schaltfläche erscheint zuerst `Load`, anschließend werden die Sprachliste und die Scroll-Komponente geladen. Während des Ladevorgangs kann das Fenster geschlossen werden; bei einem Ladefehler kann innerhalb des Pop-ups ein erneuter Versuch unternommen werden.

## Wichtige Punkte zur Integration

Der Einstiegspunkt der benutzerdefinierten Anwendung importiert zunächst aus `ui/$i18n/_.js` und ruft `init(lang_li, from_lang, initial)` auf. `I18n(dom)` verwendet standardmäßig die zur Laufzeit verfügbare Sprachliste. Durch Angabe von `code_li` lässt sich der Geltungsbereich eingrenzen. Bei einer Auswahl ruft die Komponente zuerst `setLang(code)` auf und führt anschließend die optionale Funktion `onPick(code)` aus – hier eignet sich der Ort ideal, um die Adresse zu aktualisieren.

## Anwendungsbeispiel

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## API-Beschreibung

- Standardmäßig wird `I18n(dom, code_li, pop_dom, onPick)` exportiert: Der Sprachsymbol-Button wird gemountet und `unmount()` wird zurückgegeben.
- Die benannte Exportfunktion `i18nOpen(pop_dom, code_li, onPick, onClose)` öffnet direkt das Sprachauswahlfenster und gibt eine Schließfunktion zurück. Beispiel: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
