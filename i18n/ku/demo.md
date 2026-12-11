# Rêbernameya nivîsandina nîşandanê û debugkirinê

Her pêkhate di bin `ui/<Comp>/demo/` de pêşdîtineke serbixwe û xweser heye; bêyî lînkên pêşîn ên backendê û bi adaptasyona pirzimanî, ew debugkirina serbixwe û pejirandina otomatîk bi gerokan hêsan dike.

## 1. Rêzikên nivîsandina nîşandanê (`ui/<Comp>/demo/`)

- Fayla destpêkê `demo/_.js` fonksiyoneke saf `(dom) => unmount` derdixe; dema rakirinê, bi `$un([...], () => $rm(dom, wrap))` pêkhate, abonetiya `i18n` û girêdanên DOM paqij bikin.
- Nivîsên nîşandanê di `demo/i18n/zh/_.nt` de tên nivîsandin û bi `$i18n` li cihê xwe nûve tên kirin (nivîsandina rijandî ya zimanên xwezayî qedexe ye; herwiha, dema `demo/i18n/` tune be, bikaranîna `_.nt` ya pêkhateya bingehîn ji bo armancên din qedexe ye).
- Ji bo rêzkirina konteynerên giştî, pêşî [ui/_demo](../../ui/_demo/_.js) ji nû ve bi kar bînin (wek `DemoRow`, `DemoCol`, `DemoMsg`); şêweyên taybet ên nîşandana pêkhateyê di `demo/_.styl` de binivîsin. Qedexe ye ku dûrbînî, paşxane an çarçoveyên ji bo nîşandanê di `_.styl` ya pêkhateya xwe de bên nivîsandin.
- Di `demo/_.styl` de `@import '../_.styl'` an `@import` di navbera pêkhateyan de qedexe ye; pêkhateya ku tê nîşandan û pêkhateyên wê yên pêwîst bi `import` a JS têne anîn.
- Bi daneyên simulasyonê rewşên bingehîn û danûstandinên tîpîk nîşan bidin, ji bo ku hêmanên dubare û zêde neyên çêkirin:
  - Di demo de navên komponentan, baskirinên dirêj an jî butona guhertina zimanê 「Çînakî / English」 dubare ne dinivîsin.
  - Bara jorîn a malperê [I18n](../../ui/I18n/) entegre kiriye; dema ku tenê pêkhateyek bi `bun dev <Comp>` tê debugkirin, [dev.js](../../pkg/cli/src/cmd/dev.js) bi xweber li goşeya jorîn a rastê guherkareke giştî ya ziman saz dike
  - Pêkhateyên pencereyên modaal (wek [Box](../../ui/Box/)) divê bi tikandina bişkojkekê bên vekirin; dema ku tên girêdan, bi xweber venekirin ku tevahiya rûpelê bipêçin

## 2. Fermanên debugkirina herêmî

- Destpêkirina pêşdîtina tevahiya pirtûkxaneyê (dema pêkhate an têgehek di `ui/` de tê zêdekirin an guhertin, indeks bi xweber ji nû ve tê çêkirin û nûvekirina germ tê kirin):

```sh
bun dev
```

- Destpêkirina pêşdîtineke veqetandî ya pêkhateyekê (piştgirî dide HMR û nûvekirina germ a têgehan):

```sh
bun dev Copy
```

- Di gerokê de bi awayekî yekgirtî biçin ser `http://127.0.0.1:3000` (li şûna `localhost`, `127.0.0.1` bi kar bînin).

## 3. Lîsteya kontrolkirina gerokê

- Kontrol bikin ku di konsolê û daxwazên torê de 4xx/5xx an jî xeletiyên skriptê tune ne.
- Di guhertoya sermaseyê（`1280x800`）û mobîlê（`390x844`）de tu derketina şemitîna asoyî tune be.
- Dema ku zimanên cuda（wekî Çînî / Îngilîzî / Japonî / Erebî RTL）diguherînin, sernavê nîşandanê, bişkojk û nivîsên rewşê di cih de bi hev re nûve bibin.
- Tab, hilbijartina daketî, vekirina pencereyên pop-up, girtina bi Esc/pardeyê, vegerandina kopiyê, parzûna lêgerînê û rêberiya klavyeyê hemû divê bi awayekî normal werin çalak kirin.
- Xetên qeraxên lîsteya kartan, qadên têketinê, qadên kodê û bişkojkên îkonan divê bi hev re rêk bibin; nivîs nekeve ser hev û nebeşî rêzek din bibe.
