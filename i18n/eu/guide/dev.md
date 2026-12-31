# Osagaien garapen-prozesua

Lau mailako osagai berrerabilen arkitektura eta garapen-ziklo itxia.

## 1. Mailakatzea eta kode partekatua berrerabiltzea

- Plataformaren primitiboen geruza [pkg/](../../../pkg/): konpilatzailearen, exekuzio-denboraren primitiboak eta eraikuntza-tresnak gordetzen ditu; ez du ikusmen-gaiak edo negozio-logikarik idazten
- JS hutseko tresnen geruza (`ui/<name>/`, camelCase izendapenarekin, adibidez [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): osagaien artean berrerabilgarri diren JS hutseko portaerak eta tresnen logikak gordetzen ditu; ez du `_.styl` edo `demo/` barne hartzen, lehen mailako modulutzat har daiteke `webc add` komentuan, CDN bidezko fitxategi bakarreko inportazioetan, eta erakusteko gunean erabilera arabera «huts-eskriptuak» edo «eskaerak eta bideratzaileak» kategorialetan sartzen da
- Estilo oinarrizko osagaien geruza (`style` klasea, PascalCase izendapenarekin): adibidez [Lg](../../../ui/Lg/) (diseinu-tokensak eta beira-materiala), [Bg](../../../ui/Bg/) (koadroaren atzealde etengabea), [Btn](../../../ui/Btn/) (botoi-sistema bateratua), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` fitxategiak ez du inolako JS esportaziorik, bere `_.styl` fitxategiaren eta estilo oinarrizko osagaien ondorio alderanzkorak soilik inportatzen ditu
- Interakzio- eta eduki-osagaien geruza (`ui` klasea, PascalCase izendapenarekin): estilo oinarrizko osagaiak eta JS hutseko tresna-moduluak berrerabiltzen ditu; funtzio hutsen muntaketa-interfazeak esportatzen ditu, eta deskonexio-kontrolatzaile bat edo kontrol-bilduma itzultzen du (kontrolatzaile anitzeko tupla denean, `unmount` azken postuan jartzen da; lau edo gehiago badira, izendapeneko objektu bat itzultzen da)
- Erakusteko gunearen muntaketa-geruza [site/](../../../site/): orriaren konfigurazioa [site.nt](../../../site/site.nt), Pug hezurdura eta sarrerako eskriptuak gordetzen ditu; interakzio orokorrak, primitiboak eta diseinua guztiak `ui/` edo `pkg/` geruzetara jaisten dira
- Erakustaldietarako diseinu partekatua [ui/_demo/](../../../ui/_demo/): `_` prefikoko direktorioa osagaien `demo/` barruko adibide-datuak sortzeko funtzioak eta diseinu partekatuenak (adibidez `.DemoRow`, `.DemoCol`, `.DemoMsg`) berrerabiltzeko erabiltzen da; konpilazio- eta banaketa-prozesuak prefikoko direktorio hauek automatikoki baztertzen ditu

## 2. Eskafandra eta direktorioen antolamendua

- Osagai berri bat sortu aurretik, begiratu [ui/](../../../ui/) barruko osagai daudezkiei eta [Osagaien azkar-erreferentzia](../../../skill/ls.md); berrerabilgarri diren oinarrizko gaitasunak lehentasunez berrerabili edo zabaldu.
- Eskafandrak automatikoki eguneratzen du [osagai-taldea](../../../site/compGroup.js). CamelCase tresnak `cat_js` taldean sartzen dira, eta PascalCase osagaiak `cat_ui` taldean; halaber, `--cat` aukeraren bidez dagoeneko existitzen den talde bat zehaztu daiteke. Exekuta `bun new motionCurve` biltegiaren erro-direktorioan camelCase eskriptu-huts osagai bat sortzeko. Eskafandrak `_.js` eta `i18n/zh/README.md` soilik sortzen ditu. Ordezkatu adibide-funtzioak, eta egiaztatu banaka inportazioa eta benetako deitzailea. Erreferentziatzat har daitezke [ease](../../../ui/ease/) eta [textSegment](../../../ui/textSegment/).
- Estiloak eta erakustaldiak dituzten osagaiek PascalCase izendapena erabili behar dute; exekuta hurrengo komandoa direktorio osoa sortzeko.

```sh
bun new Alert
```

- Direktorio-egiturari buruzko konbentzioa:
  - `ui/<Comp>/_.js`: osagaiaren sarrera nagusia
  - `ui/<Comp>/_.styl`: osagaiaren estiloa
  - `ui/<Comp>/demo/`: aurrebista independentearen sarrera eta `demo/i18n/zh/_.nt` fitxategiko erakustaldi-sarrerak (`dl`/`pub` eta `add` automatikoki baztertzen dira)
  - `ui/<Comp>/i18n/zh/_.nt`: osagaiaren txinerazko sarrerak (osagaiak berez erabiltzen dituen testuak soilik gordetzen ditu)
  - `ui/<Comp>/i18n/zh/README.md`: osagaiaren txinerazko dokumentazioa
  - `ui/<Comp>/svg/`: osagaiak berez erabiltzen dituen SVG ikonoak (beharren arabera sortu)

## 3. Osagaiaren logika idaztea (`ui/<Comp>/_.js`)

- Garapenari ekin aurretik, irakurri [JS kodearen arauak](../../../skill/js.md) (funtzio hutsak, `class` gabe; arrow funtzioak; `const` deklarazioak bateratzea; zerrenda-aldagaiak `_li` amaierarekin; ingelesezko iruzkinak).
- Nodoak, bilaketak eta garbiketa guztiak [dom](../../../ui/dom/) (`../dom/_.js`) modulatik inportatu behar dira:
  - Kontainerrak eta etiketak: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Eragiketak eta bilaketak: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Gertaerak eta deskonexioa: `$on`, `$esc`, `$root`, `$un` (hainbat deskonexio-funtzio bateratzen ditu eta garbiketa idempotentea bermatzen du), `$unPush` (funtzio motako aukerako deskonexio-kontrolatzaileak soilik biltzen ditu)
- Ez da zuzenean `document.createElement` deitu behar; zerrenda dinamikoetako azpinodoak garbitzean edo ordeztean, erabili `$rm` edo `$clear`, eta ez fidatu `.textContent = ''`-ean, nabigatzailearen eta headless testuinguruaren portaera koherentea bermatzeko.
- Osagaiek ezin dute zuzenean negozio-eskaerak egin. Beharrezko interfazeak posizioaren arabera eman behar dira `init(load, submit)` funtzioari; aukerako funtzionalitate baten callback-ak, berriz, posizioaren arabera eman behar dira behin bakarrik `setXxx(a, b, c)` funtzioari, erregistro eta desregistro osoa egiteko. Erakustaldietan datu lokala ematen da; benetako guneetan, eskaera-callback-ak propio injektatu behar dira. Adibide osoa [Osagaien garapen-gida](../../../skill/webc.md) dokumentuan dago.
- Kanpo zerrendak edo etiketak onartzen dituzten osagaiak `(lang) => ...` kargagailua onartu behar du, edota `init(title, item_li)` bezalako tokian bertan eguneratzeko tratzaileak eskaini; egoera independentea `setActive` bidez eguneratzen da, hizkuntza aldatzean berrzikusirik gabe aldaketak sinkronizatu eta erabiltzailearen interakzio-egoera mantendu ahal izateko (ikus [Hizkuntza anitzeko eta dokumentazioaren arauak](./i18n.md)).
- Osagaien arteko mendekotasunak bide erlatibo bidez inportatu zuzenean (adibidez, `import '../Btn/_.js'` edo `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) eta `webc add` automatikoki deskonposatuko dituzte transmititutako mendekotasunak.

## 4. Estiloak eta ikonoak idatzi (`ui/<Comp>/_.styl`)

- Jarraitu [Estiloen eta integrazio arazorik gabearen arauak](./styl.md); lehentasunez berrerabili `Lg` aldagai-tokenak eta `Btn`/`Badge` klase-izenak, eta debekatu osagaien arteko `@import` erabilera.

## 5. Idatzi erakustaldi eta dokumentazio independenteak

- Erakustaldien arauak [Erakustaldien eta arautzearen gida](./demo.md) dokumentuan ageri dira; sarrera eta READMEaren arauak, berriz, [Hizkuntza anitzeko eta dokumentazioaren arauak](./i18n.md) dokumentuan.

## 6. Probatu eta egiaztatu itxura

1. Gehitu osagai berriaren unitate-probak [ui.component.test.js](../../../test/ui.component.test.js) fitxategian; `ui/` direktorioan fitxategiak gehitu edo kentzen direnean, edo osagaien arteko mendekotasunak aldatzen direnean, eguneratu aldi berean [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) eta [cli.test.js](../../../test/cli.test.js).
2. Exekutatu `bun test` osagaiaren portaera, bi urratseko eraikuntza (`dl` -> `pub`), `add` bidezko mendekotasunen instalazioa eta erakustaldi-webgunearen eraikuntza egiaztatzeko.
3. Exekutatu `bun dev <Comp>` eta `bun dev`, eta ireki `http://127.0.0.1:3000` nabigatzailean mahaigaineko (`1280x800`) eta mugikorreko (`390x844`) ikuspegia egiaztatzeko.

## 7. Berrikusi eta itzuli hizkuntza anitzetara

- Berrikusi kodeen berrerabilera eta klase-izenen gatazkak [JS kodearen arauak](../../../skill/js.md) eta [Estiloen eta integrazio arazorik gabearen arauak](./styl.md) dokumentuekin alderatuz.
- Txinerazko dokumentazioa eta sarrerak behin betiko onartu ondoren, exekutatu `bun run tran` gainerako hizkuntzetako bertsioak batera sortzeko.
