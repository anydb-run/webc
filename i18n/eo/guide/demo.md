# Gvidilo pri verkado kaj depurado de demonstracioj

Ĉiu komponanto sub `ui/<Comp>/demo/` havas sendependan antaŭrigardon, sen backend-a antaŭa ligilo kaj kun adaptiĝo al pluraj lingvoj, por faciligi sendependan depuradon kaj aŭtomatigitan akcepton per retumilo.

## 1. Normoj por verkado de demonstracioj (`ui/<Comp>/demo/`)

- La eniga dosiero `demo/_.js` eksportas puran funkcion `(dom) => unmount`; dum muntforigo uzu `$unRoot(wrap, [...])` por purigi la komponanton, la abonojn de `i18n` kaj la DOM-nodojn.
- La demonstracia teksto skribu en `demo/i18n/zh/_.nt` kaj ĝisdatigu surloke per `$i18n` (malpermesite estas hardkodi ŝnurojn en natura lingvo, kaj ankaŭ malpermesite estas translimiĝe reuzi la `_.nt` de la komponanto mem kiam ne ekzistas `demo/i18n/`).
- Por la aranĝo de ĝeneralaj ujoj, antaŭe reuzu [ui/_demo](../../../ui/_demo/_.js) (ekzemple `DemoRow`, `DemoCol`, `DemoMsg`); la specifa stilo de la komponanta demonstracio skribu en `demo/_.styl`. Malpermesite estas enigi en la `_.styl` de la komponanto mem distancojn, fonojn aŭ kadrojn destinitajn nur por montrado.
- Malpermesite estas skribi `@import '../_.styl'` aŭ interkomponantan `@import` en `demo/_.styl`; la montrata komponanto kaj ĝiaj dependaj komponantoj estu enigitaj per JS-`import`.
- Uzu simulitajn datumojn por montri la ĉefajn statojn kaj tipajn interagojn, evitante ripetajn kaj superfluajn elementojn:
  - Ne ripetu en la demonstracio la nomon de la komponanto, longajn prezentajn pasĝojn aŭ butonon por ŝanĝi inter «ĉina / English».
  - La supra bendo de la montrloko jam integras [I18n](../../../ui/I18n/); dum depurado de unu komponanto per `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) aŭtomate montos ĝeneralan lingvan ŝanĝilon en la supra dekstra angulo.
  - Komponantoj de modaj pop-upaj fenestroj (ekzemple [Box](../../../ui/Box/)) estu aktivigitaj per butonklako; ne aŭtomate aperu dum muntado por kovri la tutan paĝon.

## 2. Komandoj por loka depurado

- Ekigu la antaŭrigardon de la tuta biblioteka montrloko (kiam oni aldonas aŭ modifas komponantojn aŭ vortojn en `ui/`, la indekso aŭtomate rekonstruiĝu kaj la paĝo varmere ĝisdatiĝu):

```sh
bun dev
```

- Ekigu izolitan antaŭrigardon de unu komponanto (subtenante HMR kaj varman ĝisdatigon de vortoj):

```sh
bun dev Copy
```

- En la retumilo aliru `http://127.0.0.1:3000` ( uzu `127.0.0.1` anstataŭ `localhost` ).

## 3. Kontrollisto por retumila akcepto

- Kontrolu, ke la konzolo kaj la retaj petoj ne montras 4xx/5xx aŭ skriptajn erarojn.
- Kontrolu, ke nek sur la labortabla versio (`1280x800`) nek sur la poŝtelefona versio (`390x844`) aperu horizontalaj skrolŝtripoj pro troaĵo.
- Kiam oni ŝanĝas inter diversaj lingvoj (ekzemple ĉina / angla / japana / araba RTL), la titolo de la demonstracio, la butonoj kaj la statusaj tekstoj devas ĝisdatiĝi samtempe surloke.
- La paĝfolioj, malsupreniraj elektiloj, malfermo de pop-upaj fenestroj, fermo per Esc aŭ kovrilo, retrokupo de kopio, serĉa filtrado kaj klavara navigado ĉiuj devas funkcii normale.
- La kartlistoj, enigkasioj, kodkasioj kaj butonoj kun ikonoj havu alĝustigitajn randojn, sen teksa kunpremo aŭ linioŝanĝo.
