# webc

Markorik gabe funtzionalismoan oinarritutako Web osagai-sistema minimalista eta eraikuntza-tresnen katea.

Osagai bakoitzak bere direktorio batean gordetzen ditu kode iturria, estiloak, hizkuntza anitzeko sarrerak eta aurrebistarako sarbidea; eraikuntza-fasean, npm-eko mendekorik gabeko ESM jatorrizko produktuak sor daitezke, zuzenean deskargatu eta aldatu edo lineako URL baten bidez `import` egin daitezkeenak.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) oinarrian, konpilazio-fasean `$i18n` deietak berridatzi; garapenean tekla-izenaren bidez hitzak lortu, argitaldian array-indizearen bidez hitzak lortu, eta hizkuntza aldaketan interfazeko testua in situ berritu, orria berreraman gabe.

Garapen-fasean, elementu bakoitzaren arabera kargatu behar diren sarrerak eta hot-updateak egin; argitalpen-pakete independenteetan eta elementuen demoetan, elementuen arabera kargatu behar diren hizkuntza-paketeak atzeratuta; webgune osoaren testu nagusiak hizkuntzaren arabera bateratu eduki-hash fitxategietan, eta aukeran igo objektu-biltegira edo idatzi tokiko direktorio batera.

## Garapen-gida

- [Osagaien garapen-prozesua](./dev.md): lau geruzako berrerabilera-arkitektura, hasierako egituraren sorrera, logikaren idazketa eta onarpen-prozesua
- [Estiloen eta integritatezko diseinuaren arauak](./styl.md): `Lg`/`Bg`/`Btn` oinarrizko sistema, klase-izenen talkak saihesteko arauak eta beira likidoaren zehaztapena
- [Demoen idazketa eta arazketa gida](./demo.md): backendik gabeko aurrebista, behar adina hizkuntza, hot-updateak eta nabigatzaileko onarpen-egiaztapen-zerrenda
- [Konpilazio-denborako hizkuntza anitzeko eta dokumentazioko arauak](./i18n.md): sarrera-formatua, `$i18n` makroa, datu-iturri dinamikoaren freskatze erreaktiboa eta itzulpena

## Instalazioa

Instalazio globala komando-lerroko tresnarentzat ([Bun](https://bun.sh/) lehenik instalatu behar da):

```sh
bun i -g @webc.site/cli
```

Biltegiko kode-iturrian garatzean, mendekotasunak instalatu ondoren, eskuizkribuen bidez azkar exekuta daiteke:

```sh
bun i
bun dev
bun test
```

## Erabilera

Sortu osagai bat, abiarazi erakusketa-estazioaren aurrebista, eta bi urratsetan eraiki osagai-pakete autonomoa deskargatzeko kontsumo-proiektu batean:

```sh
# Sortu osagai berri baten hasierako egitura
webc new Alert

# Osagai guztien erakusketa-estazioaren aurreikuspena abiarazi (nabigatzailean sartu http://127.0.0.1:3000)
webc dev

# Osagai bakarraren isolamenduko arazketa abiarazi (nabigatzailean sartu http://127.0.0.1:3000)
webc dev Copy

# Eraiki eta aurreikusi tokiko estazio estatiko independentea (HTML + Islands + demoetarako hizkuntza-paketeen karga atzeratua)
webc site --preview

# Lehen urratsa: osagai deskargagarri eta irakurgarri bat eraiki, npm-eko mendekorik gabe, dist/dl direktoriora
webc dl

# Bigarren urratsa: dist/dl direktoriotik eraiki lineako URL erreferentziak eta npm bidez argitaratutako geruza bikoitzeko paketea dist/pub direktiora
webc pub

# Kargatu osagaiak eta haien menpekotasunak ext/webc-ra, CDN edo lokal direktorio batetik (npm zerorik, package.json ez aldatuz)
webc add Copy Toast
```

Bigarren urratsean eraikitako emaitza zuzenean ere inporta daiteke nabigatzailean edo aurrealdeko kodean, URL lineal baten bidez (estilo hutsak dituzten osagaiak efektu sekundario gisa soilik inportatzen dira):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paketearen egitura

- [@webc.site/3d](../../pkg/3d/)：WGSL shader konpresorea, Rspack kargatzailea eta WebGPU egiaztapen-benchmark tresnak; xehetasunak [3D tresnen dokumentazioan](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): komando-lineako tresna, scaffoldinga, arazketa, itzulpena, bi urratseko eraikuntza, npmik gabeko deskargak eta estazio estatikoen paketatze-prozesuak integratzen dituena
- [@webc.site/compile](../../pkg/compile/): `$i18n` sintaxi-arbol abstraktuaren konpilatzailea, inportatutako mendekotasunen eskaneatzailea eta `.nt` hizkuntza-paketeen konpilazio-egiaztatzailea
- [@webc.site/pugc](../../pkg/pugc/): Pug plantxilenen konpilatzailea, zerbitzari aldeko HTML errendatze-funtzioak eta arakatzaile aldeko DOM moduluen inkrementalak sortzen ditu
- [@webc.site/rsbuild](../../pkg/rsbuild/): Stylus egiaztapena, bideratze publikoaren sortzailea eta `$i18n` konpilazio-eraldaketa integratzen dituen [Rsbuild](https://rsbuild.dev/) plugin bat
- [@webc.site/site](../../pkg/site/): Pug eta Markdown oinarrian eraikitako webgune estatiko eta demo azpaketa-motorra; xehetasunak [webguneen eraikuntza-interfazea](../../pkg/site/i18n/zh/README.md) ikus

## Osagaien direktorioa

- `ui/<modulu-izena>/`: independentean erreferentziatu eta deskargatu daitezkeen modulu lehen maila guztiak [ui/](../../ui/) azpian daude batera:
  - JS puru tresnak (lowerCamelCase izendatzea, [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) eta abar bezala): lehenetsita `_.js` eta `i18n/<hizkuntza>/README.md` bakarrik dituzte (interakzio-erabilerarako moduluak, hala nola `dom`, `demo/` ere eraman dezakete), `_.styl` ez dago
  - Oinarrizko estilo-osagaiak (`style` klasea, PascalCase izendapena): `_.styl` eta inolako JS esportaziorik gabeko efektu sekundarioko sarrera `_.js` soilik barne hartzen dituzte (bere estiloak eta mendekotasunen oinarrizko estiloak inportatzen dituena); zuzenean erreferentziatzen dira `import 'https://.../Load.js'` bidez
  - Interakzio- eta tipografia-osagaiak (`ui` klasea, PascalCase izendapena): `_.js`, `_.styl`, `i18n/<hizkuntza>/README.md` eta `demo/` barne hartzen dituzte; funtzio hutsen muntaketa-interfazeak esportatzen dituzte
  - `i18n/<hizkuntza>/_.nt`: maila bakarreko gako-balio sarrera lauak, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) txantiloi-interpolazioa onartzen du
  - `demo/`: aurrebista independenteetarako sarrera eta demoetarako `demo/i18n/<hizkuntza>/_.nt` sarrerak; `dl`/`pub` elementu-paketeak eta webgune nagusiko hizkuntza-paketeak eraikitzean automatikoki isolatzen dira, eta ez dira hasierako orrian paketatzen
- `site/`: elementuen erakustokiaren muntaketa-geruza; ikus [site/](../../site/), [site.nt](../../site/site.nt) eta Pug plantillen bidez webgune osoaren hezurdura eta interakzio-uharteak muntatzen dituena

## Barneko osagaiak

### Oinarrizko estiloak

- [Badge](../../ui/Badge/): beira likidoko txapa-etiketa
- [Bg](../../ui/Bg/): ziztuineko zeta-argi leuneko koadroaren atzealdea
- [Btn](../../ui/Btn/): beira likidoaren botoi-sistema bateratua
- [DocGrid](../../ui/DocGrid/): bi zutabeko eta hiru zutabeko dokumentuen sareta-diseinurako estiloak
- [Hero](../../ui/Hero/)：Hasierako lehen pantailaren moldagarriko sailketa-estiloak
- [Lg](../../ui/Lg/): beira likidoaren oinarrizko materialak eta diseinu-tokens
- [Load](../../ui/Load/): CSS hutsako kargatze-animazio zirkularra eta leku-otxela

### Interakzio-osagaiak

- [Bar](../../ui/Bar/): atzeratuta erakusten den goialdeko kargatze-aurrera barra
- [Back](../../ui/Back/): beira lausotu zirkularreko itzuli-botoia
- [Box](../../ui/Box/): modalko plexua (maskara, itxi-botoia eta Esc bidezko itxiera onartzen ditu)
- [BoxMd](../../ui/BoxMd/): hizkuntza anitzeko Markdown dokumentuak leipoan erakustea
- [Auth](../../ui/Auth/): kontu anitzeko saioak kudeatu, eta beharrei dagokionnekin posta elektronikoaren, telefonoaren, hirugarrenen saio-hasieraren, erregistroaren eta pasahitz-berreskura integratu
- [Captcha](../../ui/Captcha/) Deialdi-itzulera bidez Xingyun ihobideko captcha integratzen da; txertatua, popup eta lineaz kanpoko erakustaldia onartzen ditu
- [Captcha3d](../../ui/Captcha3d/) Captcha-ko kristal-esfera eta partikulen diseinuak marrazten ditu
- [Card](../../ui/Card/): ziztuineko beira lausotuaren txartelak eta zerrendak
- [CmdTab](../../ui/CmdTab/): komando-lerroa eta instalazio-iturrien etiketak txandakatzeko edukiontzia
- [Copy](../../ui/Copy/): klik bakarreko kopiatzeko ikono-botoiaren osagaia (burbuila-oharra eta automatikoko berreskuratzea ditu)
- [Http404](../../ui/Http404/): 404 orri interaktiboa eta itzulera esteka eskaintzea
- [I18n](../../ui/I18n/): hizkuntza anitzeko txandaketa-botoia eta eskuarki-zerrenda birtualaren hautaketa-plexua
- [Input](../../ui/Input/): etiketa flotatzaileko beira likidoko sarrera-koadroa (RTL eta errorea onartzen ditu)
- [InputCode](../../ui/InputCode/): egiaztapen-kodeak bidaltzea eta kontuaren arabera birbidalketa-errenkadura kudeatzea
- [InputPassword](../../ui/InputPassword/) Pasahitz sarrera kutxa, ikusita eta ezkutatuta artean aldatzeko
- [Menu](../../ui/Menu/): beira lausotuaren alboko nabigazio-menua
- [Nav](../../ui/Nav/): gardena eta flotatzaileko goialdean itsasten den nabigazio-barra
- [NavMenu](../../ui/NavMenu/): goiko nabigazio-lerro erantzunkorra eta mugikorreko menu marrazgarria
- [LinkMenu](../../ui/LinkMenu/) Goiko menuaren esteka-kanpoko menua, plataformen ikonoak eta zuzeneko esteka bakarrak onartzen ditu
- [Pop](../../ui/Pop/): beira-estiloko burbuila-ohar arinaren osagaia
- [Scroll](../../ui/Scroll/): eskuarki-zerrenda birtual arinaren edukiontzia
- [Search](../../ui/Search/): komando-panel globalaren bilaketa-osagaia (hizkuntza-aldaketa berrabiarazi gabe eguneratzea onartzen du)
- [DropMenu](../../ui/DropMenu/) Triangelu botoi bidez zabaldu daitezkeen ekintzak, teklatu nabigazioa eta irristailu ontzia onartzen ditu
- [DropChoice](../../ui/DropChoice/) Ezkerreko geziak uneko aukera adierazten duen aukera bakarreko beherako menua
- [DropGrid](../../ui/DropGrid/) Triangelu botoi bidez zabaldu daitekeen ikono menu automatiko antolatua
- [DropBar](../../ui/DropBar/) Lerroaren zabalera arabera, ez egokitzen diren ikono botoiak menuan bildu
- [Select](../../ui/Select/): beira likidoaren beheranzko hautagailua (aukeren freskatze dinamikoa onartzen du)
- [Side](../../ui/Side/): ezker-eskuinera irristatzen den beira lausotuaren panel marrazgarria
- [Tab](../../ui/Tab/): fitxak txandakatzeko elementua (angelu konkabo leunak, fitxen eguneratzea eta iraunkortasuna onartzen ditu)
- [TagFilter](../../ui/TagFilter/) Etiketen arabera kronologia txartelak iragazten ditu
- [Timeline](../../ui/Timeline/): urtearen arabera sailkatutako blogaren denbora-lerroaren alboko panela eta mugikorreko marrazki-menua
- [Toast](../../ui/Toast/): metatutako mezu-ohar arinaren barra (egoera arruntak eta erroreak onartzen ditu)
- [Toc](../../ui/Toc/): testu nagusiarekin batera irristatzen den eta nabarmentzen den flotatzaileko edukiontziko panela

### Edukiaren diseinua

- [Code](../../ui/Code/): kodea erakusteko koadro argia eta klik bakarreko kopiatzea
- [H1](../../ui/H1/): erdian kokatutako metalezko gradiente-izenburua
- [Md](../../ui/Md/): Markdown errendatze-elementu arin eta segurua (hiriztatutako kode-blokeen kopiatu-botoia barne)
- [O](../../ui/O/): zirkulu urdineko atal-izena

### 3D aktiboak

- [Logo3d](../../ui/Logo3d/)：Webgune ofizialaren lehen pantailako 3D logoa; sartze-baiketa, eldarriketa-hurbilketa eta klik-berretzea onartzen ditu
- [Stage3d](../../ui/Stage3d/)：3D kanbasoa eta estatikoki ordainki-irudiaren arteko truke ontzia
- [Text3d](../../ui/Text3d/)：Hizkunta anitzeko 3D testu-irudikapena
- [TextReveal](../../ui/TextReveal/)：Letra-letra eta hitz-hitz agerpen-animazioak
- [Word3d](../../ui/Word3d/)：Ikonoarekin sinkronizatutako 3D hitz-marka

### JS hutseko tresnak

- [$i18n](../../ui/$i18n/) Hizkuntza paketeak kargatu, hizkuntza aldatu eta terminoen aldaketen harpidetzan izan; xehetasunak [hizkuntza anitzeko exekutzeko ingurunea](../../ui/$i18n/i18n/zh/README.md) ikus.

- [dom](../../ui/dom/) Nodoak, gertariak eta deskonektatzeko funtzioak berrerabili
- [ease](../../ui/ease/)：Animazio-aurrerapena, interpolazioa eta lasaitze-funtzioak
- [key](../../ui/key/): teklatu-sarreraren egoera detektatzeko eta irisgarritasun-aktibaziorako tresna
- [lazyMount](../../ui/lazyMount/): ikus-eremuaren gurutzamenduaren bidez kostu handiko demoetan edo moduletan karga atzeratua egiten duena
- [link](../../ui/link/): domeinu bereko esteken blokeoa eta kanpoko esteketarako `_blank` markaketa
- [markdown](../../ui/markdown/): erregularrik gabeko estatu-makina bidezko Markdown analisatzailea eta segurtasun-filtrea
- [math](../../ui/math/): behar adina kargatzen den erregularrik gabeko TeX-etik MathML-era konpilatzailea
- [net](../../ui/net/): Webgunaren API aurrizkia, transferentzia funtzioa eta HTTP errorei deialdia konfiguratu
- [outTap](../../ui/outTap/): elementuaren kanpoko klikak monitorizatzeko tresna
- [router](../../ui/router/) Bezeroaldeko bideak, orri karga eta ikuspegien trukea kudeatu
- [rx](../../ui/rx/): balio erreaktiboko edukiontzirik sinpleena eta ondoriozko harpidetzak
- [scrollHide](../../ui/scrollHide/): beherantz irristatzean ezkutatzeko eta gorantz irristatzean bistaratzeko tresna
- [scrollSpy](../../ui/scrollSpy/): dokumentuko izenburuen kokapena irristatzean monitorizatzeko tresna
- [store](../../ui/store/): tokiko biltegiratutako giltza-balioen irakurketa eta idazketa
- [textFit](../../ui/textFit/)：Kanpoko kanabasan neurtzea eta programazio dinamikoz letra-tamaina moldatzea
- [textSegment](../../ui/textSegment/)：Hitz eta grafema arabera testua zatitzea
- [wgpu](../../ui/wgpu/)：WebGPU exekutatze-une arinaren primitiboak eta partekatutako shader atalak

## Proba eta egiaztapena

Biltegiko errota `bun test` exekutatuz proba osoa egin daiteke; honako hauek estaltzen ditu:

- `$i18n` konpilazioan berridaztea, mendekotasunen eskaneatzea, `demo/` sarreren mugen isolamendua eta `.nt` egiaztapena
- bururik gabeko elementuen exekuzio-denborako ingurunea, erregularrik gabeko Markdown/MathML analisatzailea eta hizkuntza anitzeko txandaketa real-timera
- bi urratseko banaketa-eraikuntza (`dl` -> `pub` -> `add`), CLI prozesua eta estazio estatiko independentearen eraikuntza

## Itzulpen-konfigurazioa

`webc tran` exekutatzean edo eraikuntza-komandoan `--tran` emanez gero, [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) erabiliz itzultzen dira `.nt` sarrerak eta dokumentuak.

Biltegiko erroko [i18n.nt](../../i18n.nt) adibidea:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: itzulpen-direktorioak eskaneatzeko komodinak
- `from`: jatorrizko hizkuntzaren kodea
- `to`: helburu-hizkuntzen kodeen zerrenda; zehazten ez bada, tresnaren barneko helburu-hizkuntza guztietara itzultzen du

Azpi-pakete bakoitzaren interfazeen azalpenak eta komando-lerroko parametroen zerrenda osoa [CLI dokumentazioan](../../pkg/cli/i18n/zh/README.md) aurki daitezke.
