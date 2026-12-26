# Clientseitiges Routing und Seitenwechsel

Initialisieren Sie das Routing mit vier Pflichtfunktionen. Nach Konfiguration der optionalen Verhaltensweisen rufen Sie `mount(main)` auf, um den Hauptcontainer zu binden und interne Links abzufangen.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Vier Pflichtfunktionen

- `routeParse(pathname, hash)` gibt `[lang, out, hash, canonicalPath?]` zurück, jeweils Sprache, Seitenkennung, Anker und kanonischer Pfad.
- `pageLoad(lang, out, signal)` ruft die Seitendaten ab und gibt `[RT_OK, page_li, side_li?]` zurück. Bei nicht gefundener Seite wird `[RT_NOT_FOUND, page_li]` zurückgegeben, bei Netzwerkfehler `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` lädt das View-Modul; `is_nf` gibt an, ob es sich um eine 404-Seite handelt.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` bindet die View ein und kann eine Deinstallationsfunktion für die jeweilige Seite zurückgeben.

## Optionales Verhalten

- `setKeepScroll(['ui/index'])` legt eine Liste von Seitenkennungen fest, für die die Scrollposition gespeichert wird. Beim Verlassen wird die Position anhand von Pfad und Abfrageparametern gespeichert; bei Rückkehr über normale Links wird sie unmittelbar nach dem Einbinden der View wiederhergestellt. Links mit Anker springen zunächst zum Ziel; bei Vorwärts- und Rückwärtsnavigation des Browsers wird die beim Verlassen gespeicherte Position wiederhergestellt.
- `setSkip(prefix_li)` setzt die zu überspringenden Pfadpräfixe. `setHashRoute(true)` wird für das Offline-Hash-Routing verwendet. `setCache(false)` bzw. `setPrefetch(false)` deaktivieren die Seiten-Cache- und Hover-Präfetch-Funktion.
- `setOnStart(fn)` führt vor der Anfrage `fn(url)` aus und kann eine Funktion zurückgeben, die das Laden stoppt. `setInitialCleanup(fn)` stellt die Bereinigungslogik für die Startseite bereit.
- `setOnSwap(fn)` führt vor dem Austausch der View `fn(page_li, side_li, route_li, is_nf, signal)` aus. `setOnDone(fn)` führt nach Abschluss `fn(url, canonicalPath, hash, is_nf)` aus. `setOnError(fn)` empfängt `fn(url, err)`.

## Seitenoperationen

`go(url, force?)` startet die Navigation; `curState()` liest die aktuelle Position, `cacheClear()` leert den Cache. Beim Verlassen der Anwendung wird `unmount()` aufgerufen, um laufende Anfragen abzubrechen, Listener zu entfernen und die aktuelle Seite zu deinstallieren.
