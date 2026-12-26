# Minimalistische native Web-DOM-Primitivbibliothek

Ein Toolset für native Browser-DOM-Operationen, Ereignisbindung und idempotente Bereinigung ohne Abhängigkeiten von Drittanbietern – ersetzt handgeschriebenen Boilerplate-Code und ist mit Headless-DOM-Tests kompatibel.

## Einbindungs-Grundlagen

Nach dem Erstellen von Knoten die Auspendlungsfunktion jedes Ereignisses mit `$on` speichern. Mit `$un(un_li, onDone)` eine einzige Abmeldefunktion zusammensetzen, die beim Aufruf in umgekehrter Reihenfolge auflöst und anschließend `onDone` aufruft. Wird eine Teilansicht ersetzt, räumt `$unClear(un_li)` nur die aktuelle Liste auf; danach kann weiterhin gesammelt werden.

## Anwendungsbeispiel

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bestätigen')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Exportierte Schnittstellen

- Knoten-Erstellung: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (setzt automatisch `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Knoten-Lese- und Schreiboperationen: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Baumoperationen: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Ereignisse und Bereinigung: `$on(el, evt, fn, opt)` (unterstützt die Zuordnung `tap -> click` sowie passive Scroll-Listener), `$hub(target, evt, fn)` (teilt über `WeakMap + Set` einen einzigen nativen Listener pro Zielereignis und hebt ihn automatisch auf, sobald der Zähler auf null steht), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` liefert eine wiederholbar aufrufbare Abmeldefunktion. Beim ersten Aufruf werden die Bereinigungsfunktionen in umgekehrter Reihenfolge ausgeführt, anschließend wird der Wurzelknoten entfernt.
- `$trimChildren(el, count)` behält die ersten `count` Kindknoten bei und entfernt überzählige Elemente am Ende. Nach einer Listenaktualisierung können vorhandene Knoten wiederverwendet werden.
- `$onEsc(el, close, enabled?)` unterdrückt beim Loslassen von Esc das Aufsteigen der Ereignisblase und ruft `close()` auf; während der Eingabemethode Zeichen zusammengesetzt werden, wird ignoriert. Wird eine Prüfungsfunktion übergeben, erfolgt die Verarbeitung nur, wenn `enabled()` wahr ist; andernfalls bleibt das äußere Element reaktionsfähig. Liefert eine Auspendlungsfunktion.
- `resizeBind` per Default-Import aus `dom/resize.js` übernehmen. `resizeBind(resize, ...el_li)` beobachtet mehrere Knoten mit einer gemeinsamen `ResizeObserver`-Instanz und liefert eine Funktion zum Trennen der Beobachtung.
- Importieren Sie `watchLayout` als Named Import aus `dom/resize.js`. `watchLayout(onChange, ...el_li)` beobachtet sowohl Elementgrößenänderungen als auch `document.fonts`-Ladeevents und gibt eine idempotente Cleanup-Funktion zurück.
- Namentlicher Import von `onDetach` und `onLeave` aus `dom/detach.js`. `onDetach(el, onRemove)` löst über einen gemeinsamen, lazy geladenen `MutationObserver` genau einmal aus, wenn ein bereits angebundener Knoten aus dem Dokument entfernt wird; `onLeave(el, onRemove)` fasst das Entladen des Knotens und `pagehide` bei Seiten ohne BFCache zusammen und stellt sicher, dass es nur einmal ausgelöst wird.

## Scrollen, Warten und stufenweises Schließen

- `pointOn` wird als Default aus `dom/point.js` importiert. `pointOn(document, fn)` abonniert Zeigerbewegungen auf der gesamten Seite. Wird statt `document` ein Element übergeben, werden nur Bewegungen auf diesem Element und seinen Kindknoten empfangen. Die gesamte Seite nutzt dieselbe Eingabequelle. Wenn Raw-Pointer-Updates unterstützt werden, wird nur einmal gelauscht; in anderen Umgebungen werden Maus- und Touch-Eingaben von der gemeinsamen Schicht einheitlich konvertiert. Der Callback liest dieselben Koordinaten, dieselbe Pointer-ID, denselben Typ und dasselbe Zielelement. Ein Aufruf der zurückgegebenen Funktion kündigt das Abonnement; wenn der letzte Abonnent austritt, wird der Listener entfernt.
- `$lang(el)` liest das Sprachtag des Elements selbst oder des nächstgelegenen Vorfahrens. Ohne Deklaration oder bei leerem Tag wird `undefined` zurückgegeben, was sich für die Übergabe an einen Tokenizer eignet.
- `$pointX(rect, event, width = 1)` und `$pointY(rect, event, height = 1)` nutzen das bereits ermittelte Rechteck direkt, geben jeweils nur die horizontale bzw. vertikale Koordinate zurück und lesen das Layout nicht erneut ein.
- `$point(el, event, width = 1, height = 1)` wandelt die Zeigerposition in `[x, y]` innerhalb des Elements um. Standardmäßig wird die relative Position zurückgegeben; werden die Abmessungen des Originalbilds übergeben, ergeben sich Bildkoordinaten. Dezimalstellen und Werte außerhalb des Bereichs bleiben erhalten, damit bei Ziehen durchgehend weitergerechnet werden kann.
- `$motionReduce()` liefert das Medienabfrageobjekt für die Systemeinstellung „Weniger Animationen". Über `.matches` ist der aktuelle Wert ablesbar; mit einem `change`-Listener lässt sich auf Änderungen reagieren. Fehlt `matchMedia` in der Umgebung, wird `undefined` zurückgegeben.
- `$reveal(view, item, block = 'nearest')` scrollt ausschließlich den angegebenen vertikalen Container, damit der aktuelle Eintrag in den sichtbaren Bereich gelangt. Mit `'center'` wird der Eintrag zentriert. Geeignet für Menüs, Suchergebnisse und Dropdown-Listen.
- `$busy(el, active)` setzt oder entfernt `aria-busy`. `$loadBox(host, target?)` fügt innerhalb des Hosts eine [Load](https://webc.site/zh/ui/Load)-Ladeanimation ein und liefert den Platzhalterknoten. Standardmäßig wird der Platzhalter als beschäftigt markiert; wird `target` übergeben, stattdessen dieser Container. Nach Abschluss des Ladevorgangs wird der Platzhalter entfernt und der Zustand des äußeren Containers mit `$busy(target, false)` zurückgesetzt.
- `$loadWait(task, signal)` zeigt beim Warten auf das Pop-up-Modul eine schwebende `Load`-Animation an und gibt das Ergebnis der ursprünglichen Aufgabe zurück. Vor der Nutzung `../Load/_.js` importieren. Bei Beendigung der Aufgabe oder beim Empfang eines Abbruchs wird die Animation entfernt. Das dynamische Laden wird dennoch abgeschlossen; vor dem Einhängen sollte `signal.aborted` geprüft werden.
- `layerBind` per Default-Import aus `dom/layer.js` übernehmen. Beim Öffnen einer Schicht `layerBind(mask, close)` aufrufen; beim Schließen oder Abmelden die zurückgegebene Bereinigungsfunktion ausführen. [Box](https://webc.site/zh/ui/Box) und [Side](https://webc.site/zh/ui/Side) teilen sich die Schließreihenfolge; Esc bearbeitet stets nur die zuletzt geöffnete Schicht. Wird `close` weggelassen, wird die Schicht gesperrt, um ein versehentliches Schließen unterliegender Schichten zu verhindern.
