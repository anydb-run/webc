# Demoak idazteko eta debugatzeko gida

Osagai bakoitzak bere kabuzko aurrebista independentea du `ui/<Comp>/demo/` azpian; atzeko zerbitzaririk gabe, aurreko kateen konfiguraziorik gabe eta hizkuntza anitzetara egokituta dago, bereizita debugatzeko eta nabigatzaile bidezko onarpen automatikoa errazteko.

## 1. Demoak idazteko arauak (`ui/<Comp>/demo/`)

- Sarrera-fitxategiak, `demo/_.js`-k, funtzio garbi bat esportatzen du: `(dom) => unmount`. Desmuntatzean, `$un([...], () => $rm(dom, wrap))` erabili behar da osagaia, `i18n`-en harpidetzak eta DOM nodoak garbitzeko.
- Demoaren testuak `demo/i18n/zh/_.nt` fitxategian idatzi behar dira, eta `$i18n` bidez bertan berraktualizatu (ezin dira hizkuntza naturaleko kateak gogor kodeatu, ezta `demo/i18n/` ez dagoenean osagaiaren propioaren `_.nt` fitxategia beste testuinguru batzuetan berrerabili ere).
- Ontzi orokorren diseinurako, lehentasunez berrerabili [ui/_demo](../../ui/_demo/_.js) (adibidez, `DemoRow`, `DemoCol` eta `DemoMsg`). Osagaiaren demoarentzako estilo espezifikoak `demo/_.styl` fitxategian idatzi; erakuspen-helburuko distantziak, atzealdeak edo kanpo-markoak ezin dira osagaiaren propioaren `_.styl` fitxategian sartu.
- Debekatuta dago `demo/_.styl` fitxategian `@import '../_.styl'` edo osagaien arteko `@import`-ik idaztea; demo-osagaia eta mendekotasuneko osagaiak JS bidez `import` erabiliz sartu behar dira.
- Erabili simulatutako datuak egoera nagusiak eta interakzio tipikoak erakusteko, elementu errepikakor eta soberakunak saihestuz:
  - Demoan ezin dira osagaiaren izena, aurkezpen-luzaroak edo «txineraz / Ingelesez» hizkuntza-aldaerarako botoia berriro idatzi.
  - Webgunearen goiko barra [I18n](../../ui/I18n/) integratuta dago; osagai bakarra `bun dev <Comp>` bidez debugatzean, [dev.js](../../pkg/cli/src/cmd/dev.js)-k goiko eskuinean hizkuntza-aldaerarako txandakatzaile global bat muntatzen du automatikoki.
  - Modalko leiho pop-up moduko osagaiak (adibidez, [Box](../../ui/Box/)) botoi baten klikak aktibatzen ditu; ez dira muntatzean automatikoki agertu behar, orrialde osoa estaltzeko.

## 2. Bertako debug-aginduak

- Abiarazi liburutegi osoaren webgunearen aurrebista (`ui/` osagaiak edo sarrerak gehitu edo aldatzean, indizea automatikoki berreraiki eta berraktualizazio bizia egiten du):

```sh
bun dev
```

- Abiarazi osagai bakarreko aurrebista isolatua (HMR eta sarreren berraktualizazio bizia onartzen ditu):

```sh
bun dev Copy
```

- Nabigatzailean, sar zaitez beti `http://127.0.0.1:3000` helbidera (`localhost`-en ordez `127.0.0.1` erabiliz).

## 3. Nabigatzaileko onarpen-egiaztapen-zerrenda

- Kontsultatu kontsolak eta sare-eskaerek ez dutela 4xx/5xx akatsik edo escriptu-hutsegiterik.
- Mahai gaineko pantailan (`1280x800`) eta mugikorrean (`390x844`), ez dago ezker-eskuineko eskorapen-barrarik edo gainditze-irteerarik.
- Hizkuntza desberdinak (adibidez, txinera / ingelesa / japoniera / arabiera RTL) aldatzean, demoaren izenburuak, botoiek eta egoera-testuak bertan berraktualizatu behar dira.
- Fitxak, beherako zerrendetako aukeraketak, leihoen irekiera, Esc/estalkiaren bidezko ixkera, kopiatzearen feedbacka, bilaketa-iragaztea eta teklatu-bidezko nabigazioa guztiak behar bezala aktibatu behar dira.
- Txartel-zerrenden, sarrera-koadroen, kode-koadroen eta ikono-botoien ertzak lerrokatuta egon behar dute, testua estutu edo lerro berrietan banatu gabe.
