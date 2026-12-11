# Gvidilo por verki kaj depurigi demonstraciojn

Ĉiu komponento havas sendependan, memsufiĉan antaŭrigardon sub `ui/<Comp>/demo/`, sen iu ajn backend-a antaŭa dependeco kaj kun adaptiĝo al pluraj lingvoj, por faciligi sendependan depuradon kaj aŭtomatigitan akceptadon per retumilo.

## 1. Normoj por verki demonstraciojn (`ui/<Comp>/demo/`)

- La eniga dosiero `demo/_.js` eksportas puran funkcion `(dom) => unmount`; dum malŝargo uzu `$un([...], () => $rm(dom, wrap))` por forigi la komponenton, la `i18n`-abonon kaj la DOM-nodojn.
- La demonstracia teksto skribu en `demo/i18n/zh/_.nt` kaj refreŝigu surloke per `$i18n` (malpermesite estas malmoliĝi naturlingvajn ĉenojn, kaj ankaŭ malpermesite estas, kiam `demo/i18n/` mankas, translimiĝe reuzi la `_.nt` de la komponento mem).
- Por la aranĝo de ĝeneralaj ujoj, antaŭe reuzu [ui/_demo](../../ui/_demo/_.js) (ekz. `DemoRow`, `DemoCol`, `DemoMsg`); la stiloj, specifaj por la komponenta demonstracio, skribu en `demo/_.styl`. Malpermesite estas retroenverŝi en la `_.styl` de la komponento mem distancojn, fonojn aŭ kadrojn destinitajn nur por prezento.
- Malpermesite estas skribi `@import '../_.styl'` aŭ plukomponentan `@import` en `demo/_.styl`; la demonstratan komponenton kaj ĝiajn dependajn komponentojn enkonduku per JS-`import`.
- Uzu simulan datumon por montri kernajn statojn kaj tipajn interagojn, evitante duplikajn kaj redundajn elementojn:
  - En demo ne skribu ripetajn nomojn de komponantoj, longajn prezentojn aŭ la lingvosŝanĝan butonon de «Ĉina / English»
  - Montru, ke la supra paĝobarto jam integras [I18n](../../ui/I18n/); dum provado de unuopa komponanto per `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) aŭtomate montros globalan lingvosŝanĝilon en la supra dekstra angulo
  - Modaltaj pop-upaj komponantoj (kiel [Box](../../ui/Box/)) estu aktivigitaj per butonpremo; ne lasu ilin aŭtomate aperigi dum montado kaj kovri la tutan paĝon

## 2. Lokaj provaj komandoj

- Lanĉu la antaŭrigardon de la tuta biblioteka montrpaĝo (kiam aldonas aŭ modifas `ui/`-komponantojn kaj lokalizajn enirojn, la indekso aŭtomate rekonstruiĝos kaj varmrefreŝiĝos):

```sh
bun dev
```

- Lanĉu la izolitan antaŭrigardon de unuopa komponanto (subtenante HMR kaj varmĝisdatigon de lokalizaj eniroj):

```sh
bun dev Copy
```

- Unue aliru per la retumilo ĉe `http://127.0.0.1:3000` (uzu `127.0.0.1` anstataŭ `localhost`).

## 3. Retumila akcepta kontrola listo

- Kontrolo, ke la konsolo kaj retaj petoj ne enhavu 4xx/5xx-erarojn aŭ skriptajn esceptojn.
- Sur labortablo (`1280x800`) kaj sur poŝtelefono (`390x844`) ne aperu horizontalaj rulumŝtripoj pro elverŝo.
- Kiam oni ŝanĝas inter diversaj lingvoj (ekz. Ĉina / Angla / Japana / Araba RTL), la demonstraj titoloj, butonoj kaj statotekstoj refreŝiĝu samloke kaj samtempe.
- Paĝetiloj, falmenaj elektiloj, malfermo de pop-upaj fenestroj kaj fermado per Esc/ŝirmilo, respondoj pri kopio, serĉfiltrado kaj klavara navigado – ĉiuj devas funkcii normale.
- Kartlistoj, enigkajoj, kodkajoj kaj ikonbutonoj havu aliniitajn randojn; ne estu tekstoj kunpremitaj aŭ linioŝanĝitaj.
