# Rêbernameya nivîsandina nîşandanê û debugkirinê

Her pêkhate di bin `ui/<Comp>/demo/` de pêşdîtineke serbixwe û xweser heye; bêyî girêdanên pêşîn ên backendê û bi adaptasyona pirzimanî, debugkirina serbixwe û pejirandina otomatîk bi gerokan hêsan dike.

## 1. Rêzikên nivîsandina nîşandanê (`ui/<Comp>/demo/`)

- Fayla destpêkê `demo/_.js` fonksiyoneke saf `(dom) => unmount` derdixe; dema rakirinê bi `$unRoot(wrap, [...])` pêkhate, aboneyên `i18n` û girêdanên DOMê paqij dike.
- Nivîsên nîşandanê di `demo/i18n/zh/_.nt` de tên nivîsandin û bi `$i18n` li cihê xwe nûve tên kirin (nivîsandina rijandî ya rêzên zimanê xwezayî qedexe ye; herwiha, dema `demo/i18n/` tune be, bikaranîna `_.nt`-a xwe ya pêkhateyê di derveyî de qedexe e).
- Ji bo rêzkirina konteynerên giştî, pêşî [ui/_demo](../../../ui/_demo/_.js) ji nû ve bi kar bîne (wek `DemoRow`, `DemoCol`, `DemoMsg`); şêweyên taybet ên nîşandana pêkhateyê di `demo/_.styl` de binivîse. Qedexe ye ku dûrbînî, paşxane an çarçoveyên ji bo nîşandanê di `_.styl`-a xwe ya pêkhateyê de bên nivîsandin.
- Di `demo/_.styl` de `@import '../_.styl'` an `@import`-a di navbera pêkhateyan de qedexe ye; pêkhateya ku tê nîşandan û pêkhateyên wê yên pêwîst bi `import`-a JSê tên anîn.
- Bi daneyên simulasyonê rewşên bingehîn û danûstandinên tîpîk nîşan bide, ji hêmanên dubare û zêde dûr biveje:
  - Di demo de navê pêkhateyê, beşên dirêj ên danasînê an jî bişkojka guherandina zimanê «Çînî / English» dubare neke
  - Bara jorîn a malperê [I18n](../../../ui/I18n/) entegre kiriye; dema ku tenê pêkhateyek bi `bun dev <Comp>` tê debugkirin, [dev.js](../../../pkg/cli/src/cmd/dev.js) bi xweber li goşeya jorîn a rastê guherkerekî giştî yê ziman saz dike
  - Pêkhateyên pencereyên modî (wek [Box](../../../ui/Box/)) bi tikandina bişkojkekê tên çalak kirin; dema montajê bi xweber venekirin ku tevahiya rûpelê bipêçin

## 2. Fermanên debugkirina herêmî

- Pêşdîtina tevahiya pirtûkxaneyê dest pê bike (dema pêkhate an têgeha `ui/` tê zêdekirin an guhertin, indeks bi xweber ji nû ve tê çêkirin û nûvekirina germ tê kirin):

```sh
bun dev
```

- Pêşdîtineke veqetandî ya pêkhateyekê dest pê bike (piştgirî ji bo HMR û nûvekirina germ a têgehan):

```sh
bun dev Copy
```

- Bi gerokan bi awayekî yekgirtî biçin ser `http://127.0.0.1:3000` (li şûna `localhost`, `127.0.0.1` bi kar bînin).

## 3. Lîsteya pejirandina gerokê

- Piştrast bike ku di konsolê û daxwazên torê de 4xx/5xx an jî xeletiyên skriptê tune ne.
- Li ser maseyê (`1280x800`) û mobîlê (`390x844`), tu şemitîna asoyî an derketina ji sînoran tune be.
- Dema ziman tên guhertin (wek Çînî / Îngilîzî / Japonî / Erebî RTL), sernavê nîşandanê, bişkojk û nivîsên rewşê li cihê xwe bi hev re nûve bibin.
- Tab, hilbijartina dropdown, vekirina pencereyê, girtina bi Esc/pardeyê, vegerandina kopiyê, lêgerîn û parzûn, herwiha rêberiya bi klavyeyê hemû divê bi awayekî normal bên çalak kirin.
- Rêzên lîsteya kartan, qadên têketinê, qutiyên kodê û bişkojkên îkonan divê bi aliyên xwe rast bên rêzkirin; nivîs nekeve ser hev û neyê qutkirin.
