# Festefast sidepanel som justerer posisjon og høyde i forhold til toppnavigasjonen

Legg til `.DocRail` på sidepanelet for å plassere det ved siden av hovedinnholdet. Ved rulling av siden stopper sidepanelet under navigasjonen, og kan scrolles uavhengig ved for mye innhold.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Dokumentnavigasjon, innholdsfortegnelser og tidslinjer for blogger bruker [Scroll](https://webc.site/zh/ui/Scroll)-rullelister, der overskrifter og filterfeltene forblir øverst. Når listen overstiger den tilgjengelige høyden, kan du rulle eller føre pekeren over glidebryterområdet for å se rullefeltet. Når du bytter artikkel, ruller det aktuelle elementet inn i det synlige området.
- `--nav-top` styrer festeposisjonen, med 82 px reservert som standard.
- `--rail-gap` styrer det nedre mellomrommet, med 20 px reservert som standard. Den maksimale høyden beregnes ved å trekke disse to avstandene fra `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) og [Timeline](https://webc.site/zh/ui/Timeline) inkluderer allerede sidepanelstiler. Flerspalteoppsett kan kombineres med [DocGrid](https://webc.site/zh/ui/DocGrid).
