# Suchbares Auswahlwidget für Länder oder Regionen

Liste ausklappen und direkt auswählen, oder den Namen in der aktuellen Sprache, den englischen Namen, den zweistelligen Ländercode oder die Vorwahl eingeben, um zu filtern. Mit den Pfeiltasten und Enter bestätigen, mit Esc abbrechen. Das Eingabefeld zeigt den lokalisierten Namen an; der Callback liefert den stabilen zweistelligen Ländercode zurück.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` leitet den Anfangs-Länderwert standardmäßig aus der aktuellen UI-Sprache ab. Beim Sprachwechsel bleiben die Auswahl und der eingegebene Suchbegriff erhalten.
- `input` ist ein natives Eingabefeld. `getVal()` gibt den bestätigten Ländercode zurück. `isEditing()` gibt an, ob gerade gesucht wird.
- `setVal(code, notify = false)` aktualisiert die Auswahl; standardmäßig wird kein Callback ausgelöst. `unmount()` räumt Knoten, Listener und Sprach-Abonnements auf.
- Der Auswähler übernimmt die Tastatursteuerung und die virtuelle Bildlaufleiste von [SelectSearch](https://webc.site/zh/ui/SelectSearch). Er nutzt dieselben [country](https://webc.site/zh/ui/country)-Daten wie [InputPhone](https://webc.site/zh/ui/InputPhone). Jede Region wird nur einmal angezeigt; Regionen mit gemeinsamer Vorwahl lassen sich jeweils einzeln auswählen.
