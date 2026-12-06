# webc

Web eta Lynx arteko markorik gabeko osagai funtzionalen sistema eta eraikuntza-tresnen katea.

Osagai bakoitzak bere direktorio batean gordetzen ditu kode iturria, estiloak, hizkuntza anitzeko sarrerak eta aurrebistarako sarbidea; eraikuntza-fasean, npm-eko mendekorik gabeko ESM jatorrizko produktuak sor daitezke, zuzenean deskargatu eta aldatu edo lineako URL baten bidez `import` egin daitezkeenak.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) oinarrituta, konpilazioan `$i18n` deien kodea berridatzi behar da posizio-indizearen arabera hizkuntza-paketeetara sarbidea egiteko; hizkuntza aldatzean, interfazearen testua berehala freskatzen da, orria birkargatu beharrik gabe.

Garapen-aldian, sarrera behar adina kargatzen dira osagai bakoitzaren arabera, eta eguneratze beroa onartzen da; pakete independenteak argitaratzean, hizkuntza dagokionaren sarrerak osagai bakoitzaren arabera kargatzen dira; webgune osoa eraikitzean, berriz, hizkuntzaren arabera bateratzen dira edukia duten hash-fitxategiak, eta aukeran objektu-biltegira igo edo tokiko direktorio batean idatzi daitezke.

## Instalazioa

Instalazio globala komando-lerroko tresnarentzat ([Bun](https://bun.sh/) lehenik instalatu behar da):

```sh
bun i -g @webc.site/cli
```

## Erabilera

Sortu osagai bat, abiarazi erakusketa-estazioaren aurrebista, eta bi urratsetan eraiki osagai-pakete autonomoa deskargatzeko kontsumo-proiektu batean:

```sh
# Sortu osagai berri baten hasierako egitura
webc new Alert

# Abiarazi osagai guztien erakusketa-estazioaren aurrebista
webc dev

# Abiarazi osagai bakarreko isolamenduko depurazioa (aukerakoa: aktibatu Lynx-eko depurazio-fluxua)
webc dev Copy --lynx

# Lehen urratsa: osagai deskargagarri eta irakurgarri bat eraiki, npm-eko mendekorik gabe, dist/dl direktoriora
webc dl

# Bigarren urratsa: dist/dl direktoriotik eraiki lineako URL erreferentziak eta npm bidez argitaratutako geruza bikoitzeko paketea dist/pub direktiora
webc pub

# 0-netik CDN batetik edo lokalaren direktorio batetik npm bidez osagaiak eta haien mendekotasunak deskargatu src/ui direktiora (package.json aldatu gabe)
webc add Copy Toast -o src/ui

# Webgune osoaren ekoizpen-baliabideak eta edukiaren hash-ak dituen hizkuntza-paketa eraiki
webc build --target all
```

Zuzenean ere inporta daiteke nabigatzailean edo front-end kodean, bigarren urratsean sortutako emaitza URL baten bidez:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Paketearen egitura

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli)：Komando-lerroko tresna; maketa-sortzea, arazketa, itzulpena, bi urratseko eraikuntza, npm-etik deskargarik gabea eta webgune osoaren paketatze-prozesua integratzen ditu.
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile)：`$i18n`-ren sintaxi-arbolaren konpilatzailea, eskuarkiaren esportazioak eskaneatzeko tresna eta `.nt` hizkuntza-paketeak konpilatu eta egiaztatzeko tresna
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): hizkuntza anitzeko egoera-kudeaketa, adibideen arteko bus globala, orrien arteko irrati-saioa eta bi noranzkoko exekuzio-denborako kargatzailea
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)：Web eta [Lynx](https://lynxjs.org/) eraikuntza-konfigurazioak bateratzeko [Rsbuild](https://rsbuild.dev/) plugin eta erakusketa-webguneetako middlewarea
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): nabigatzaileko nodoen jatorrizko manipulazioa, estiloen inyekzioa, gertaeren lotura, arbel-kliparen eta biribildu-biraketa-barraren primitiboak
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Lynx Element PAPI-n oinarritutako bi muturreko lerrokatze-nodoaren primitiba eta atzealdeko bi harietako pasabidea
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): funktio puruen bidezko balio erreaktiboentzako edukiontzi minimalista eta deribatutako harpidetza-primitiboak

## Osagaien direktorioa

Komponente bakoitza `ui/<konponente-izena>/` azpian dago, eta erabilerako eta dokumentaziorako baliabide guztiak berau barne ditu:

- `_.js`：Osagaiaren sarrera nagusia, muntatzeko funtzioa esportatzen du `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) estiloa, osagaiaren erro-klasearen esparruan idatzita, osagaien artean `@import` egin gabe
- `i18n/<hizkuntza>/_.nt`: maila bakarreko gako-balio sarrera lauak, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) txantiloi-interpolazioa onartzen du
- Osagaiaren dokumentazioa; lehen lerroko izenburua webgunearen indize-laburpena erakusteko erabiltzen da
- Aurrebistarako sarbide independentea; deskarga-pakete independente bat eraikitzean automatikoki baztertzen da

## Barneko osagaiak

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): etiketa eta lerro anitzeko deskribapena dituen edukiontzi-txartela
- [Kopiatu](https://atomgit.com/anydb/webc/tree/main/ui/Copy): botoi bat-bateko kopiatua, egoeraren iradokizunarekin eta berrezarpen automatikoarekin
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n)：Hizkuntza-zerrenda murgildua
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll)：Plataforma anitzeko kusten barrena irristatzen den barra pertsonalizagarriaren edukiontzia
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): egoera aldatzeko fitxa-panela
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast)：goiko ohartarazpen arina; itxi automatikoa, ilarako ordezkapena eta Esc sakatuz irtetea onartzen ditu

## Itzulpen-konfigurazioa

`webc tran` exekutatzean edo eraikuntza-komandoan `--tran` emanez gero, [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) erabiliz itzultzen dira `.nt` sarrerak eta dokumentuak.

Biltegiaren erroko `i18n.nt` adibidea:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: itzulpen-direktorioak eskaneatzeko komodinak
- `from`: jatorrizko hizkuntzaren kodea
- `to`: helburu-hizkuntzen kodeen zerrenda; zehazten ez bada, tresnaren barneko helburu-hizkuntza guztietara itzultzen du

Azpipakete bakoitzaren interfazearen azalpenak eta komando-lerroaren parametroen zerrenda osoa [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) dokumentazioan ikus daitezke.
