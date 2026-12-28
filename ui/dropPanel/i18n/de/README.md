# In der Nähe der Auslöser-Schaltfläche ein schwebendes Panel öffnen und den Schließzeitpunkt verwalten

Für die Wiederverwendung in Select, SelectSearch, DropMenu und InputDate. In Kombination mit dem LgPanel-Stil von Lg werden Rahmen, Rundung, Hintergrund und Schatten einheitlich gehalten. Das schwebende Panel nutzt die oberste Browser-Ebene, um ein Abschneiden durch scrollbare Container zu vermeiden. Der Aufrufer ist für Inhalt, Rolle, Auslöseereignis und den Fokus nach dem Öffnen verantwortlich.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` enthält die Auslöser-Schaltfläche `trigger` und das schwebende Panel `menu`. Der vierte Parameter kann ein Positionierungselement angeben; standardmäßig wird die Schaltfläche verwendet.
- Der fünfte Parameter `fit(menu, width, height)` passt die Rastergröße an die Breite der äußeren Zeile und die verfügbare Höhe an und priorisiert die Anzeige darüber.
- `isOpen()` ermittelt den aktuellen Zustand. `aria-expanded` des Auslöselements zeigt den Expandierzustand an; das Panel-Layout kann über `:popover-open` adressiert werden. `position()` positioniert das Panel nach einer Inhaltsänderung neu.
- `close()` schließt das Panel; `dismiss()` schließt es und gibt den Fokus an die Schaltfläche zurück. Die Esc-Taste entspricht `dismiss()`. Das Panel schließt sich auch beim Klick außerhalb, beim Verlassen des Fokus, beim Scrollen des äußeren Bereichs oder bei einer Fenstergrößenänderung.
- `unmount()` schließt das Panel und räumt die Listener auf; der Knoten wird vom Aufrufer entfernt.
