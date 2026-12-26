# Komponente für die 404-Fehlerseite

Zentrierte 404-Anzeige mit interaktivem „Flüssigglas-Geist“, inklusive Augennachführung, wütenden Laserstrahlen und einem Easter Egg, bei dem der Geist beim Klicken explodiert und wieder erscheint. Über `setHref` und `$i18n` lassen sich Zieladresse und Sprache direkt wechseln.

## Wichtige Punkte zur Anbindung

Bei statischen Websites genügt es, die Adresse der Startseite zu übergeben. Wenn eine Single-Page-Application die Rückwärtsnavigation übernehmen soll, stellen Sie `onHome(href, event)` bereit. Nach einem Sprachwechsel rufen Sie `setHref(next)` auf; der Callback erhält die neue Adresse. Beim Verlassen der Fehlerseite rufen Sie `unmount()` auf.

## Anwendungsbeispiel

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parameter und Rückgabewerte

- `dom`: Das Container-Element, an das die Komponente angehängt wird
- `home_href`: Die URL der Startseite, standardmäßig `'/'`
- `onHome(href, event)`: Optionaler Callback, der den Klick auf die Zurück-Schaltfläche abfangen kann (häufig für PJAX-Umleitungen verwendet)
- Rückgabewert `[setHref, unmount]`: `setHref(next_href)` aktualisiert die URL der Zurück-Schaltfläche, `unmount()` beendet die Animations-Schleife, entfernt die Laser-/Canvas-Ebenen und zerstört die Komponente
