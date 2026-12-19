# Ljóspunktsvalstaðfesting

Fylgdu röð leiðbeininganna að ofan og smelltu í röð á þrír mynstur í fljótandi stjörnuþokunni. Smellur á taldan tölustaf hleypur því svari og öllum þeim sem fylgja, og smellur á endurnýjunartakk skiptir um spurningu.

Keyrðu `webc add Captcha` til að setja upp viðbótina og láttu hana senda spurningar og staðfestingu með afturkalli. Við [hix](https://crates.io/crates/hix) bakenda keyrðu beint `webc add Captcha.hix`; sjá [Aðlögun staðfestingar](https://webc.site/zh/ui/Captcha.hix).

## Sjálfgefin aðlögun

Eftir að hafa upphafstillt allar beiðnir vefsins með [api](https://webc.site/zh/ui/api) sækir `Captcha.hix/default.js` sjálfkrafa spurningu, opnar [Box](https://webc.site/zh/ui/Box) og endurtekur upprunalegu beiðnuna með svarið. Eftir síðuna þarf ekki lengur að búa til sprettiglugga né skrá inn sendingarfall.

## Sjálfstæð aðlögun

Sækja spurningu og senda svar eru báðar nauðsynlegar aðgerðir; hver staðfesting er upphafstillt sjálfstætt.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Afturkallsgildi fyrir sækingu og staðfestingu

Bæði afturköllin geta skilað fylki beint eða ósamstundis skilað sama fylki. Innstóðan gildi eru innflutt úr `./ui/Captcha/_.js`.

- `load(signal)` skilar einni spurningu `[seed, round_li, width, height]`. `seed` er auðkenni spurningarinnar sem sendast óbreytt aftur við sendingu; breidd og hæð eru miðað við hnefan upprunalegu myndarinnar.
- Hver umferð í `round_li` er `[kind, hint_li, image]`. `kind` í smeltspurningu er `KIND_ICON` (númer 1). `hint_li` inniheldur SVG Blob í smeltrað, og fjöldi smella er `hint_li.length`. `image` er hreyfimynd í WebP Blob.
- `submit(seed, click_li, signal)` tekur við upprunalegum myndhnitum sameinuðum eftir umferðum `[[x, y], ...]`. Skila má `[PASS]` við rétta niðurstöðu. Við rangt svar, ef skilað er `[RETRY]`, endurkallar viðbótin `load`; ef skilað er `[RETRY, next]` er næsta spurning sýnd beint. `next` er á sama formi og gildi `load`.
- Við villu í beiðni er villa kastað; fest viðbót bíður 3 sekúndur áður en hún sækir nýja spurningu. Bæði afturköllin taka við `AbortSignal` og núverandi beiðni er stöðvuð þegar viðbót er aflýst.

## Festing og sprettigluggi

- `mount(dom, onDone?, challenge?)` skilar aflýsingarfalli. Þegar staðfesting hefur gengið í gegn er `onDone()` kallað.
- `open(signal?, challenge?, dom?)` opnar bundinn sprettiglugga; skilar `true` eftir að staðfesting tókst en `false` ef glugginn var lokaður eða beiðnin stöðvuð. Hægt er að senda inn fyrirfram tilbúna spurningu og tiltekinn ílát.
- Við innfellingu skaltu nota `const unmount = mount(dom, onDone)` og kalla `unmount()` þegar farið er af síðunni.
- Ef aðeins innfelling er nauðsynleg má einnig nota sjálfgefinn útflutning `Captcha(dom, load, submit, onDone?, challenge?)`, þar sem sækifallið og sendingarfallið eru send inn samkvæmt staðsetningu.
- Ef fyrirfram afkóðuð `challenge` er send er hægt að sleppa fyrstu sækningu spurningar.

## Staðbundin sýning

Sýningin hleður kyrrstæðum skrám úr `/captcha/`-möppu vefsíðunnar og keyrir Rust-kóða, sem er sameiginlegur þjóninum, innan Web Worker. Uppbygging, teiknun agna, kóðun hreyfimynda í WebP og staðfesting með smelli eru öll framkvæmd í vafranum, án þess að þurfa að tengjast viðskiptaflötum.

Innfelldi hluturinn og sprettiglugginn halda hvor um síðan sinni núverandi spurningu. Endurnýjun skiptir gömlu spurningunni út; rangt svar eða útrun býr til nýja spurningu. Þegar sprettigluggi er lokaður eða íhlutur er fjarlægður hættir samsvarandi Worker.

Þegar sýning er uppfærð skaltu keyra `./wasm.sh` og `bun tests/wasm.js` í `captcha_verify`-möppunni og afrita bæði `captcha_verify.js` og `captcha_verify_bg.wasm` úr `npm/` yfir í `public/captcha/` á vefsíðunni.

Við formlega innleiðingu býr þjónninn til spurningar og staðfestir svör, en vafrinn spilar hreyfimyndirnar sem hann fær beint. Íhluturinn reiknar aðeins út upprunaleg hnit út frá svæði spurningarmyndarinnar; stækkun né línubrot telja tilkynningarstik inn í smellaðstaðsetningu.
