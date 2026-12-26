# Opna eit flytande panel nær utløysarknappen og styr stengingstida

Kan gjenbrukast av Select, SelectSearch, DropMenu og InputDate. Saman med LgPanel-stilen til Lg får ein einheitlege ramar, avrunda hjørne, bakgrunn og skugge. Det flytande panelet blir vist øvst i nettlesaren for å unngå at det blir skore av av rullerande behaldarar. Den som kallar komponenten, er ansvarleg for innhaldet, rolla, utløysingshendelsen og fokuset etter opning.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` inneheld utløysarknappen `trigger` og det flytande panelet `menu`. Det fjerde parameteret kan angi kva element panelet skal posisjonere seg i høve til; standard er knappen.
- Det femte parameteret `fit(menu, width, height)` kan justere rutestørrelsen etter breidda på den ytre raden og den tilgjengelege høgdene, og prioriterer å vise panelet ovanfor.
- `isOpen()` spør om statusen. `aria-expanded` på utløysarelementet viser om panelet er opna, og panelet kan stilast med `:popover-open`. `position()` posisjonerer panelet på nytt når innhaldet endrar seg.
- `close()` fell saman panelet, medan `dismiss()` òg gjev fokuset tilbake til knappen. Å trykkje Esc svarar til `dismiss()`. Panelet fell saman når ein klikkar utanfor, fokuset flyttar seg ut, den ytre raden rullar, eller vindaugestorleiken endrar seg.
- `unmount()` fell saman panelet og fjernar lyttarane; den som kallar, må fjerne noden.
