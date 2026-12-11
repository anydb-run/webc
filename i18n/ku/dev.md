# Rêbaza Pêşvebirina Pêkhateyan

Arşîtekta çar-qatî ya dubarekirina pêkhateyan û daxulûna pêşvebirinê.

## 1. Qat-bûn û Dubarekirina Kodê Giştî

- Qata prîmîtîvên platformê [pkg/](../../pkg/): cihê prîmîtîvên DOM, bersiv-dar, kompîler û amûrên avakirinê; li wir mijarê vîzûel an lojîka kar tune ye
- Qata amûrên JS-ê saf (`ui/<name>/`, navbûna camelCase, wek [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): cihê tevger û lojîka amûrên JS-ê saf ên di navbera pêkhateyan de dubarekirî; ne `_.styl` û `demo/` nîne, wek modûleke yekem dikare beşdarî `webc add`, vexwarîna yek-fayle ya CDN û nîşandana qada «amûrên JS-ê saf» ya malperê nîşander bibe
- Çîna pêkhateyên şêwazê ya bingehîn (klasa `style`, navandin bi PascalCase): wek [Lg](../../ui/Lg/) (tokenên sêwiranê û materyala camê), [Bg](../../ui/Bg/) (paşxaneya canvasê ya bêqut), [Btn](../../ui/Btn/) (pergala bişkokan a yekgirtî), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); di `_.js` de tu derxistina JS tune ye, tenê importkirina bandorên alî yên `_.styl` a xwe û pêkhateyên şêwazê yên bingehîn tê kirin
- Qata pêkhateyên têkiliyê û naverê (cureya `ui`, navbûna PascalCase): dubarekirina pêkhateyên şêwey bingehîn û modûlên amûrên JS-ê saf, derxistina navgîna montaja fonksiyonên saf û veguhastina stêrka derxistinê an komûna kontrolê (gava ku zêdetirî yek stêrk hebin, `unmount` li dawî tê danîn; 4 an zêdetir: objeyek bi nav tê veguhastin)
- Qata karanîna malperê nîşander [site/](../../site/): parastina rêxistina pelan [site.nt](../../site/site.nt), skeley Pug û skriptê vegerînê; têkiliyên giştî, prîmîtîv û çapkerinê bi tevahî ber bi `ui/` an `pkg/` ve tên hilgirtin
- Çapkerina nîşandana hevbeş [ui/_demo/](../../ui/_demo/): pîvanên bi pêşgira `_` tenê ji bo dubarekirina şêweyên çarçoveyê giştî yên `demo/` ya pêkhateyan tên bikaranîn (wek `.DemoRow`, `.DemoCol`, `.DemoMsg`), prosesa kompîlasyonê û belavkirinê bi xwebixwe pîvanên bi pêşgira xêzê jêr paşguh dike

## 2. Skele û Plankirina Pîvayan

- Berî nû çêkirinê, pêş pêkhateyên heyî yên [ui/](../../ui/) û [Indeksa Pêkhateyan](./README.md#内置组件) binêrin; hêzên bingehîn ên dubarekirî pêşî werin dubarekirin an firehkirin.
- Fermanê bimeşîne da ku skeleya pîvanê were çêkirin, navê pêkhateyê bi PascalCase tê bikaranîn:

```sh
bun new Alert
```

- Rêzên pîvayê:
  - `ui/<Comp>/_.js`: navgîna sereke ya pêkhateyê
  - `ui/<Comp>/_.styl`: şêweya pêkhateyê
  - `ui/<Comp>/demo/`: navgîna serxwebûna pêş-nîşandanê û gotinên nîşandanê ya `demo/i18n/zh/_.nt` (`dl`/`pub` û `add` bi xwebixwe tên paşguhkirin)
  - `ui/<Comp>/i18n/zh/_.nt`: gotinên çînî yên pêkhateyê (tenê nûserên ku ji ber xweya pêkhateyê tên bikaranîn têne danîn)
  - `ui/<Comp>/i18n/zh/README.md`: belgeya ravekirinê ya çînî ya pêkhateyê
  - `ui/<Comp>/svg/`: îkonên SVG yên xweser ên pêkhateyê (li gorî hewceyê tên çêkirin)

## 3. Nûsarkirina Lojîka Pêkhateyê (`ui/<Comp>/_.js`)

- Berî pêşvebirinê [Rêzên kodê JS](../../skill/js.md) bixwînin (fonksiyonên saf bê `class`, fonksiyonên tîrêjê, yekitina `const` ragihandinan, guherbarên lîsteyê bi `_li` diqedin, nivîsandina bi zimanê îngilîzî).
- Primitîvên node, lêpirsîn û paqijkirinê hemû bi yekgirtî ji [dom](../../ui/dom/) (`../dom/_.js`) tên importkirin:
  - Konteyner û etiket: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operasyon û pirs: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Bûyer û derxistin: `$on`, `$esc`, `$root`, `$un` (komkirina gelek fonksiyonên derxistinê û garantîkirina paqijkirina idempotent)
- Bikaranîna rasterast a `document.createElement` qedexe ye; dema paqijkirinê an guherandina bin-noktên lîsteyên dinamîk, `$rm` an `$clear` bi kar bînin, li ser `.textContent = ''` ne bisekinin, da ku tevgera di bîroser û hawîrdoya headless ya ceribandinê de wekhev be.
- Navgîna daneyan ji paşxanê veqetandî ye, berhevdana daneyan û baskirina rewşê bi parameteran tên danîn; pêkhateyên lîsteyan an etiketên derveyî qebûl dikin, divê dîlkerê `(lang) => ...` piştgirî bikin an stêrkan wek `setList`/`setLabels`/`setTitle` ji bo nûvekirina li cihê xwe peyda bikin, da ku dema guherandina zimanê guherînên hevgirtî bê nûvekirin û rewşa têkiliya bikarhêner bên parastin (ji bo zêdetir binihêre [Rêzên pir-zimanî û belgekirinê](./i18n.md)).
- Girêdayî di navbera pêkhateyan de bi rêyê têkildar rasterast tên import (mînak `import '../Btn/_.js'` an `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) û `webc add` bi xwebixwe girêdayî derbasdar analîz dikin.

## 4. Nûsarkirina Şêweyan û Îkonan (`ui/<Comp>/_.styl`)

- [Rêzên şêwe û dîzaynê bê-alî](./styl.md) bişopînin, pêşî nîşankirên guherbarên `Lg` û navên cureyê `Btn`/`Badge` dubare bikin, `@import` di navbera pêkhateyan de qedexe ye.

## 5. Nûsarkirina Nîşandana Serxwe û Belge

- Rêzên nîşandanê li [Rêbera nîşandanê û debugkirinê](./demo.md) binêrin, rêzên gotin û README li [Rêzên pir-zimanî û belgekirinê](./i18n.md) binêrin.

## 6. Ceribandin û Qebûnkirina Vîzûel

1. Li [ui.components.test.js](../../test/ui.components.test.js) ceribandina yekîneyî ya pêkhateyên nû zêde bikin; dema zêdekirin/derxistin di pîvane `ui/` de an guherîna girêdayî di navbera pêkhateyan de hebe, [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) û [cli.test.js](../../test/cli.test.js) jî bi heman demê nûve bikin.
2. `bun test` rûnkirin, da ku tevgera komponentan, avakirina du gavî (`dl` -> `pub`), sazkirina pîvên `add` û avakirina siteya nîşandana kontrol bike.
3. `bun dev <Comp>` û `bun dev` rûnkirin, `http://127.0.0.1:3000` li gorî navgîna veke da ku beşa masî (`1280x800`) û beşa mobîlê (`390x844`) kontrol bike.

## 7. Kontrola dubare û wergihandina pirzimanî

- Li gorî [Standartên koda JS](../../skill/js.md) û [Standartên xweşhî û sêvanîya bê-xêz](./styl.md) kontrola dubare ya koda dubare û lihevhatina navên classê.
- Puştî diyarkirina dîjîalên çînî û gotinên dawîhatî, `bun run tran` rûnkirin da ku versionên zimanên din bi heman demî çêke.
