# Vor- und Zurücknavigation im selben Container

Beim Öffnen der nächsten Seite werden zunächst die Knoten und Listener der vorherigen Seite bereinigt. Beim Zurückkehren ruft die angegebene Funktion die Seite neu auf; Formularinhalte wie Passwörter oder Prüfzeichen werden nicht zwischengespeichert.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Details' : 'Liste', 'Zurück zur Liste')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Details anzeigen')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` montiert eine neue Seite und gibt `[header, un_li]` zurück. Die Bereinigungsfunktion der aktuellen Seite wird in `un_li` eingetragen.
- Wird ein Titel benötigt, `header()` einmal aufrufen. Den Text mit `init(title, backLabel)` aktualisieren oder die Label-Leiste in `head` einfügen. Das Zurück-Verhalten mit `setBack(fn)` ändern; bei Übergabe von `undefined` wird der Zurück-Button ausgeblendet.
- `nav.back()` entspricht einem Klick auf den Zurück-Button. Beim Verlassen des Containers `nav.unmount()` aufrufen.
