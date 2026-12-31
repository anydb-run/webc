# Demoak idazteko eta arazteko gida

Osagai bakoitzak bere kabuzko aurrebista independentea du `ui/<Comp>/demo/` azpian; atzeko sistemaren hasierako loturarik gabe eta hizkuntza anitzetara egokituta, bereizita araztea eta nabigatzaileetako automatizaziozko onarpena errazten ditu.

## 1. Demoak idazteko arauak (`ui/<Comp>/demo/`)

- Sarrera-fitxategiak, `demo/_.js`-k, funtzio huts bat esportatzen du: `(dom) => unmount`. Desmuntatzean, `$unRoot(wrap, [...])` erabili behar da osagaia, `i18n`-en harpidetzak eta DOM nodoak garbitzeko.
- Demoaren testuak `demo/i18n/zh/_.nt` fitxategian idatzi behar dira, eta `$i18n` bidez tokian bertan freskatu (ezin dira hizkuntza naturaleko kateak gogor kodeatu, ezta `demo/i18n/` ez dagoenean osagaiaren propioaren `_.nt` fitxategia beste testuinguru batzuetan berrerabili ere).
- Ontzi orokorren diseinuan, lehentasunez berrerabili behar da [ui/_demo](../../../ui/_demo/_.js) (adibidez, `DemoRow`, `DemoCol` eta `DemoMsg`). Osagaiaren demoarentzako estilo bereziak `demo/_.styl` fitxategian idatzi behar dira; ezin dira erakuspen-helburuko tartetxeak, atzealdeak edo kanpo-markoak osagaiaren propioaren `_.styl` fitxategian sartu.
- Debekatuta dago `demo/_.styl` fitxategian `@import '../_.styl'` edo osagaien arteko `@import` bat idaztea; demo-osagaia eta mendekotasuneko osagaiak JS bidez `import` erabiliz sartu behar dira.
- Erabili simulatutako datuak egoera nagusiak eta interakzio tipikoak erakusteko, elementu errepikakor eta soberakunak saihestuz:
  - Demoan ezin dira osagaiaren izena, aurkezpen-luzaroak edo «txineraz / English» hizkuntza-aldaketa-botoia berriro idatzi.
  - Webgunearen goiko barra [I18n](../../../ui/I18n/) integratuta dago; osagai bakarra `bun dev <Comp>` bidez araztean, [dev.js](../../../pkg/cli/src/cmd/dev.js) fitxategiak goiko eskuinean hizkuntza-aldaketa global bat automatikoki muntatzen du.
  - Modaleko leihatila duten osagaiek (adibidez, [Box](../../../ui/Box/)) botoi baten klikaren bidez aktibatu behar dira; ezin dira muntatzean automatikoki agertu, orrialde osoa estaltzeko.

## 2. Lokeko arazteko komandoak

- Abiarazi liburutegi osoaren webgunearen aurrebista (`ui/` osagaiak edo sarrerak gehitu edo aldatzean, indizea automatikoki berreraiki eta freskatu egiten da):

```sh
bun dev
```

- Abiarazi osagai bakarreko aurrebista isolatua (HMR eta sarreren freskatze dinamikoak onartzen ditu):

```sh
bun dev Copy
```

- Nabigatzailean, sar zaitez beti `http://127.0.0.1:3000` helbidera (`127.0.0.1` erabili, ez `localhost`).

## 3. Nabigatzaileko onarpen-zerrenda

- Kontsolan eta sare-esketan ez dago 4xx/5xx akatsik edo escripturen salbuespenik egon behar du.
- Ez dago ez mahaigainean (`1280x800`) ez mugikorrean (`390x844`) eskuineko eskuoi-lerroen gaindizainik.
- Hizkuntza desberdinak (adibidez, txinera / ingelesez / japonieraz / arabieraz RTL) aldatzean, demoaren izenburuak, botoiek eta egoerako testuek tokian bertan eta sinkronizatuta freskatu behar dute.
- Fitxak, beherako aukeraketa, leihatilen irekita eta Esc/estalkiaren bidezko ixtea, kopiatzearen feedback-a, bilaketa-iragaztea eta teklatuaren bidezko nabigazioa guztiak behar bezala aktibatu behar dira.
- Txartelen zerrenden, sarrera-kutxen, kode-kutxen eta ikono-botoien ertzak lerrokatuta egon behar dute, testua estutu edo lerro berrian hasi gabe.
