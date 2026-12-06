# Rêbera nivîsîn û ceribandina nîşandanê

Her komponent di `ui/<Comp>/demo/` de pêşdînamek serxweş a xwerû heye, bi rêya sifir-a paşxanê, ji bo ceribandina serxweş û qebûnkirina otomatîk a gorê.

## 1. Pîvanên nivîsîna nîşandanê (`ui/<Comp>/demo/`)

- Pelê derbasê `demo/_.js` fonksiyonek saf `(dom) => unmount` derdixe; dema derxistin pêk were, komponent û aboneyên bûyeran tên paqijkirin.
- Şêweyên çapemeniya nîşandanê di `demo/_.styl` de tên nivîsîn; qasnkirin ku valahî, paşxane an çarçoveya nîşandanê were berevajîkirin nav `_.styl` a xweya komponent.
- Di `demo/_.styl` de `@import '../_.styl'` an `@import` a di navbera komponentan de qasnkirin; komponenta nîşandanê û komponentên girêdayî bi `import` a JS tên hilandin.
- Bi daneyên simulasyonê rewşên bingehîn û karkirinên tipîk nîşan bidin; unsurên dubare û zêde ji xwe re:
  - Di demo de navê komponent, nûvekirina dirê an pênên guhertina ziman "Çînî / English" dubare nevinivîsin
  - Bara jorîn a malperê nîşanê [I18n](../../ui/I18n/) entegre kiriye; dema ceribandina komponentek tenê `bun dev <Comp>` ye, [dev.js](../../pkg/cli/src/cmd/dev.js) bi xweber li aliyê jorînê rastê guhêrera ziman a global saz dike
  - Komponentên pîlana modalê (wekî [Box](../../ui/Box/)) bi klîka pênê tên destpêkirin; di dema sazkirinê de bi xweber dernekevin û rûpa temam neperçiqînin

## 2. Fermanên ceribandina herêmî

- Pêşdînama malpera nîşanê ya hemû kütêbhaneyê dest pê bike:

```sh
bun dev
```

- Pêşdînama serxweş a komponentek tenê dest pê bike (piştgiriya HMR û nûvekirina germ a peydanan):

```sh
bun dev Copy
```

- Gor bi awayekî yekgirtî li `http://127.0.0.1:3000` ve girêdayî dike (li şûna `localhost` ji `127.0.0.1` bi kar tîne).
- Pişî zêdekirin an jêbirina pîlek komponent li jêrê `ui/`, divê `bun dev` were destpêkirin dabe, da ku nûveka indeksa pîlan hemû komponentan bersive.

## 3. Lîsteya qebûnkirina gorê

- Konsolê û daxwazên torê ji ber xetayên 4xx/5xx an pirsgiranîyên skriptê kontrol bike.
- Li ser mejûsî (`1280x800`) û meymûnî (`390x844`) tu barê vegerandina asayî tune ye.
- Rûp, hilbijartina jêrkirinê, vekirina pîlan û girtina bi Esc/peçana paşxanê, vegerandina nûvekirinê, gefteya lêgerînê û rêwîbûna klavyeyê hemû bi awayekî normal tên destpêkirin.
- Lîsteya kartan, qutiyên têketinê, qutiyên kodê û pênên îkonan li ser xêzên hevrêyî hevrûyî ne; tu pêçandin an guherandina xeta nivîsê tune ye.
