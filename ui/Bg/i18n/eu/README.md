# Zeta-oihalaren distira leuneko oihartzun-ondo etengabea

Webgune osoari gris-argiko zeta-oihalaren distira leuneko oihartzun-ondo bat egiten dio, diseinu-berregituratze oinarriarekin; `.Bg` klasearen bidez oihartzun-ontzi independenteetan berrerabil daiteke.

## Konexio-puntu nagusiak

Aplikazioaren sarrerako puntuan behin `import './ui/Bg/_.js'` inportatze nahikoa da orrialde osoaren atzealdearen eta letra-tipoaren arauak aplikatzeko. Toki-koontainerentzat, `Bg` klasea erabili. Ez dago muntatzeko kalerik edo deskargatzeko atzaparririk.

## Erabilera-adibidea

```js
const canvas = $div('Bg')
```

## Estiloen deskribapena

- `@layer base`-ean, `html, :host` elementuetarako modu bateratuan ezarri `t` sans-serif aldakorreko letra-tipo globala, korrika leuna eta letra-tipoaren doikuntza finak, osagaien tokiko prioritatea gainidatzi ez dadin
- Automatikoki ezarri `html, body`-rentzat `svg/bg.svg` irudiaren bidezko ikus-eremuaren atzealdea finkoa eta `var(--c-ink, #111)` tinta-kolore nagusia
- `code, kbd, samp, pre` elementuei eta `.Mono` tresna-klaseei (hona barne: `.Mono > input` / `.Mono > textarea`) modu bateratuan konfiguratu `c` letra-tipo monoespaziatua, eta formulario-kontrolentzat `font-family: inherit` aktibatu
- `.Bg` estilo-klasea zuzenean erabil daiteke barruti lokal baten oihartzun-ondo betetzeko
