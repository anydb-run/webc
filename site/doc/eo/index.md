# WebC

Minimalismaj funkciaj retkomponentoj, nula rultempa kosto per kompilada plurlingvo, kaj statika HTML + dinamika insula reteja klastera motoro.

## Ĉefa dezajno

- Nula rultempa kadra kunligo: komponantoj eksportas nur purajn funkciojn `(dom, ...args) => unmount`, per fajngranulecaj `$`-primitivoj rekte regante la originan DOM
- Kompilada `$i18n`-makro: dum la konstruado plurlingvaj tekstoj estas rekte kompilitaj en ciferecajn fadenojn kaj laŭbezon dispecigitajn lingvopakaĵojn kun minimuma kafera kosto
- Nependa distribuĉeno: `webc dl` kaj `webc pub` generas komponantan fontkodon, kiu ne bezonas npm-instalon kaj povas esti rekte importita per retumila ESM-URL aŭ uzata per loka kopio
- Statika antaŭeco, dinamika insulo (SSG + Islands): la ĉefa dokumento, navigado, komponanta katalogo kaj formuloj en MathML estas rekte eldonataj kiel kompleta semantika HTML dum la konstruado; serĉado, lingva ŝanĝo, koda kopio kaj komponanta kareto estas progresive plifortigitaj per malpezaj insuloj

> [!TIP]
> Rulu `bun dev` en la terminalo por realtempa antaŭrigo de ĉi tiu retejo ĉe `http://127.0.0.1:3000`, kun apogo de varma ĝisdatigo por `.md`, `.pug` kaj `.nt`.

## Rapida komenco

```sh
bun dev
bun site --ext .html --preview
```
