# Gvidilo pri verkado kaj deĉifrado

Ĉiu komponento havas sian propran sendependan antaŭrigardon sub `ui/<Comp>/demo/`, sen bezono de backend-a antaŭa ligilo, por faciligi sendependan debugadon kaj aŭtomatan akceptan testadon per retumilo.

## 1. Demonstrado de verkaj normoj (`ui/<Comp>/demo/`)

- Eniga dosiero `demo/_.js` eksportas puran funkcion `(dom) => unmount`, kiu muntadon forigas kaj purigas la komponanton kaj eventajn abonumojn.
- La demonstra aranĝa stilo estas skribita en `demo/_.styl`; malpermesite estas kontraŭe aldoni al la propra `_.styl` de la komponanto spacojn, fonojn aŭ kadrojn destinitajn nur por prezento.
- Malpermesite skribi `@import '../_.styl'` en `demo/_.styl` aŭ uzi `@import` inter komponantoj; atendu, ĝis la demonstra komponanto kaj ĝiaj dependaj komponantoj estos enmetitaj per JS-`import`.
- Uzu simulan datumon por montri la kernan staton kaj tipajn interagojn, evitante ripetiĝajn kaj superfluajn elementojn:
  - Ne reskribu en la demo la nomon de la komponanto, longan prezenton aŭ la lingvŝanĝan butonon «ĉina / angla»
  - Montras, ke la supra paĝobarto jam integras [I18n](../../ui/I18n/); dum unukomponaĵa ekzamenado per `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) aŭtomate montros tutmondan lingvan ŝanĝilon en la supra dekstra angulo.
  - Modalaj pop-up-komponantoj (ekzemple [Box](../../ui/Box/)) estas lanĉataj per butonklako; ne aŭtomate montru ilin post montado, tiel ke ili kovru la tutan paĝon.

## 2. Komandoj por loka debogado

- Ekigi antaŭrigardon de la tuta biblioteka retejo:

```sh
bun dev
```

- Startu la izolan antaŭrigardon de unuopa komponanto (subtenante HMR kaj varman aktualigon de terminoj):

```sh
bun dev Copy
```

- Aliru unue per la retumilo al `http://127.0.0.1:3000` (uzu `127.0.0.1` anstataŭ `localhost`).
- Post kiam vi aldonas aŭ forigas direktoriojn de komponantoj sub `ui/`, vi devas restartigi `bun dev`, por ke la bufero de la direktoria indekso denove skanu ĉiujn komponantojn.

## 3. Kontrollisto por retumila akcepto

- Kontrolu, ke la konzolo kaj retaj petoj ne montru 4xx/5xx aŭ skriptajn erarojn.
- Nek la labortabla versio (`1280x800`) nek la poŝtelefona versio (`390x844`) montras horizontalan transbordadon de horizontala skrollujo.
- La paĝfolioj, falmenaj elektoj, malfermo de ŝprucfenestroj, fermo per Esc/ŝirmilo, retrokupo pri kopiado, serĉa filtrado kaj klavara navigado ĉiuj funkcias normale.
- La kartlisto, eniga kampo, koda kajo kaj ikonbutonoj estas alineitaj laŭ la randoj, sen teksa kunpremo aŭ linioŝanĝo.
