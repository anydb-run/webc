# Rêbaza Pêşvebirina Pêkhateyan

Arşîtekta çar-qatî ya dubarekirina pêkhateyan û daxulûna pêşvebirinê.

## 1. Qat-bûn û Dubarekirina Kodê Giştî

- Qata abstraksiyona platformê [pkg/](../../../pkg/): kompîlator, abstraksiyonên dema pêkanînê û amûrên avakirinê dihewîne; ne temayên dîtbarî û ne jî lojîka bazirganî dinivîse
- Qata amûrên tenê JS (`ui/<name>/`, bi navên camelCase, wek [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): tevger û lojîkên amûrî yên tenê JS ku di navbera pêkhateyan de ji nû ve tên bikaranîn dihewîne; `_.styl` û `demo/` tê de tune ne; dikare wek modûleke serdest beşdarî `webc add` û importkirina yek-faylî ya CDNê bibe; li malpera nîşandanê li gorî armancê di bin kategoriyên wek «tenê skript» an «xwestin û rêçendin» de tê rêzkirin
- Çîna pêkhateyên şêwazê ya bingehîn (klasa `style`, navandin bi PascalCase): wek [Lg](../../../ui/Lg/) (tokenên sêwiranê û materyala camê), [Bg](../../../ui/Bg/) (paşxaneya canvasê ya bêqut), [Btn](../../../ui/Btn/) (pergala bişkokan a yekgirtî), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); di `_.js` de tu derxistina JS tune ye, tenê importkirina bandorên alî yên `_.styl` a xwe û pêkhateyên şêwazê yên bingehîn tê kirin
- Qata pêkhateyên têkiliyê û naverê (cureya `ui`, navbûna PascalCase): dubarekirina pêkhateyên şêwey bingehîn û modûlên amûrên JS-ê saf, derxistina navgîna montaja fonksiyonên saf û veguhastina stêrka derxistinê an komûna kontrolê (gava ku zêdetirî yek stêrk hebin, `unmount` li dawî tê danîn; 4 an zêdetir: objeyek bi nav tê veguhastin)
- Qata karanîna malperê nîşander [site/](../../../site/): parastina rêxistina pelan [site.nt](../../../site/site.nt), skeley Pug û skriptê vegerînê; têkiliyên giştî, prîmîtîv û çapkerinê bi tevahî ber bi `ui/` an `pkg/` ve tên hilgirtin
- Rêzkirina nîşandanê ya parvekirî [ui/_demo/](../../../ui/_demo/): peldanka bi pêşgira `_` ji bo `demo/`-ya pêkhateyan fonksiyonên hilberandina daneyên nimûneyê û şêweyên sêwiranê yên giştî (wek `.DemoRow`, `.DemoCol`, `.DemoMsg`) ji nû ve bi kar tîne; pêvajoya derxistin û belavkirinê peldankên bi pêşgira xeta jêrîn bi xweber paşguh dike

## 2. Skele û Plankirina Pîvayan

- Berî nû çêkirinê, pêş pêkhateyên heyî yên [ui/](../../../ui/) û [Indeksa Pêkhateyan](../README.md#内置组件) binêrin; hêzên bingehîn ên dubarekirî pêşî werin dubarekirin an firehkirin.
- Scaffold xweber [koma pêkhateyan](../../../site/compGroup.js) nûve dike. Amûrên camelCase biçûk dikevin nav `cat_js`, pêkhateyên PascalCase mezin dikevin nav `cat_ui`; herwiha bi `--cat` dikare komeke heyî were diyarkirin. Di roota depoyê de `bun new motionCurve` bimeşîne da ku pêkhateyeke tenê skriptî ya camelCase biçûk biafirînî. Scaffold tenê `_.js` û `i18n/zh/README.md` diafirîne. Fonksiyona nimûneyê biguherîne û bi awayekî cuda serbixwebûna importê û jî karanîna bi rastî biceribîne. Dikare referansa [ease](../../../ui/ease/) û [textSegment](../../../ui/textSegment/) were kirin.
- Bileşkên bi şêwe û nîşander bi navê PascalCase tên navxistin; emrên jêrîn bimeşînin da ku rûbera temam çê bibe.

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

- Berî pêşvebirinê [Rêzên kodê JS](../../../skill/js.md) bixwînin (fonksiyonên saf bê `class`, fonksiyonên tîrêjê, yekitina `const` ragihandinan, guherbarên lîsteyê bi `_li` diqedin, nivîsandina bi zimanê îngilîzî).
- Primitîvên node, lêpirsîn û paqijkirinê hemû bi yekgirtî ji [dom](../../../ui/dom/) (`../dom/_.js`) tên importkirin:
  - Konteyner û etiket: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Kar û lêgerîn: `$txt`、`$cls`、`$join`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - Bûyer û rakirin: `$on`、`$esc`、`$root`、`$un`（gelek fonksiyonên rakirinê kom dike û paqijkirina idempotent misoger dike）、`$unPush`（tenê desthilatên hilbijartî yên rakirinê yên cureyê fonksiyonê berhev dike）
- Bikaranîna rasterast a `document.createElement` qedexe ye; dema paqijkirinê an guherandina bin-noktên lîsteyên dinamîk, `$rm` an `$clear` bi kar bînin, li ser `.textContent = ''` ne bisekinin, da ku tevgera di bîroser û hawîrdoya headless ya ceribandinê de wekhev be.
- Komponênt qebûlnakene ku rasterast daxwazên xizmetê bide. Interfeysên pêwîst li gorî cihê bên danî `init(load, submit)`; callback-yên heman taybetmendiyê bijînî li gorî cihê yek caran bên danî `setXxx(a, b, c)`, komûnî hemûyî tên tomartin û betalkirin. Demo daneyên herêmî peyda dike; malpera fermanî callback-ên daxwazê bixwe bide. Nimûneyê temam li [Rêbernameya Pêşvebirina Komponêntan](../../../skill/webc.md) heye.
- Pêkhateyên ku lîstey an etîketên derveyî qebûl dikin, divê barkekerê `(lang) => ...` piştgirî bikin an jî fonksiyonên nûvekirina li cihê xwe wek `init(title, item_li)` peyda bikin; rewşa serbixwe bi `setActive` tê nûvekirin, da ku dema ziman tê guhertin bêyî nûbarinê guhertin bi awayekî hevaheng pêk were û rewşa têkiliya bikarhêner were parastin (ji bo hûrguliyan binêre [Rêziknameya Pirzimanî û Belgeyan](./i18n.md)).
- Girêdayî di navbera pêkhateyan de bi rêyê têkildar rasterast tên import (mînak `import '../Btn/_.js'` an `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../../pkg/cli/src/cmd/dl.js) û `webc add` bi xwebixwe girêdayî derbasdar analîz dikin.

## 4. Nûsarkirina Şêweyan û Îkonan (`ui/<Comp>/_.styl`)

- [Rêzên şêwe û dîzaynê bê-alî](./styl.md) bişopînin, pêşî nîşankirên guherbarên `Lg` û navên cureyê `Btn`/`Badge` dubare bikin, `@import` di navbera pêkhateyan de qedexe ye.

## 5. Nûsarkirina Nîşandana Serxwe û Belge

- Rêzên nîşandanê li [Rêbera nîşandanê û debugkirinê](./demo.md) binêrin, rêzên gotin û README li [Rêzên pir-zimanî û belgekirinê](./i18n.md) binêrin.

## 6. Ceribandin û Qebûnkirina Vîzûel

1. Di [ui.component.test.js](../../../test/ui.component.test.js) de testên yekeyî yên komponentên nû zêde bikin; heke zêdekirin an jêbirin di pênjiya `ui/` de be an jî guherîna girêdayîtiyên di navbera komponentan de hebe, [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) û [cli.test.js](../../../test/cli.test.js) jî bi heman demê nûve bikin.
2. `bun test` rûnkirin, da ku tevgera komponentan, avakirina du gavî (`dl` -> `pub`), sazkirina pîvên `add` û avakirina siteya nîşandana kontrol bike.
3. `bun dev <Comp>` û `bun dev` rûnkirin, `http://127.0.0.1:3000` li gorî navgîna veke da ku beşa masî (`1280x800`) û beşa mobîlê (`390x844`) kontrol bike.

## 7. Kontrola dubare û wergihandina pirzimanî

- Li gorî [Standartên koda JS](../../../skill/js.md) û [Standartên xweşhî û sêvanîya bê-xêz](./styl.md) kontrola dubare ya koda dubare û lihevhatina navên classê.
- Puştî diyarkirina dîjîalên çînî û gotinên dawîhatî, `bun run tran` rûnkirin da ku versionên zimanên din bi heman demî çêke.
