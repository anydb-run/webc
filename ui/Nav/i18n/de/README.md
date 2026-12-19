# Transparente, schwebende Sticky-Navigation

Transparente, rahmenlose Navigationsleiste mit beidseitigen Slots, die die `Lg`-Layout-Tokens `--w-max` und `--pad-x` nutzt und links/rechts am darunterliegenden Inhalt ausgerichtet ist; sie klappt beim Herunterscrollen des Scroll-Containers automatisch ein und blendet sich beim Hochscrollen wieder ein, und exportiert die auf `rx.hook(true)` basierenden `[onNav, navEmit]` zur seitenweiten Synchronisierung externer Zustände wie `--nav-top`.

## Wichtige Punkte zur Anbindung

`dom` dient zur Platzierung der Navigation, während `scroll_view` der Container ist, in dem tatsächlich gescrollt wird. Die Inhalte der linken und rechten Seite werden jeweils den beiden zurückgegebenen Knoten zugeordnet. Die optionale Funktion `onState(hidden, floated)` empfängt den Ein-/Ausblende- und den Schwebestatus. Beim Entladen der Seite werden die Unterkomponenten, externen Abonnements und die Navigation jeweils bereinigt.

## Anwendungsbeispiel

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parameter und Exporte

- Standardexport `Nav(dom, scroll_view, onState)`: montiert die linken und rechten Slots sowie den Listener zum Ein-/Ausblenden beim Scrollen und gibt `[left, right, unmount]` zurück
- Benannte Exporte `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: bindet vorhandene Navigationsknoten und teilt Benachrichtigungen zum Ein-/Ausblendestatus
