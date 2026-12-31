# Gunearen eraikuntza-interfazea

Markdown dokumentuak eta osagaien demoak hizkuntza anitzeko gune estatiko edo lineaz kanpoko aplikazio gisa eraikitzen dira. Lineako gunek aurrez errenderizatutako orriak, behar direnean kargatzen diren osagai interaktiboak, modeloentzat irakurgaiko dokumentazio-indizeak eta konprimitutako gune-mapiak eskaintzen dituzte.

Importatu `init` `@webc.site/site`-tik, eta pasatu proiektuaren arbaso-direktorioa. `init(cwd)` bakoitzak zeregin independente bat sortzen du. Behar bezala deitu `setXxx` metodoei, eta ondoren exekutatu `await job.build()`. Berez, `site/site.nt` irakurtzen du, eta eraikuntza-modua `page` da. Ezarpen-metodo guztiek uneko zeregina itzultzen dute, eta kateka deitu dakieke.

## Erabilera

Demoa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js) fitxategitik dator:

```js
import { init } from '@webc.site/site'

// Gune estatiko baten irteera eraiki, itzulpenik edo historikoaren idazketarik egin gabe
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Zereginaren metodoak

### Sarrerak eta eraikuntza-moduak

- `init(cwd = process.cwd())` metodoak eraikuntza-zeregin independente bat sortzen du.
- `setConf(path)` metodoak gunearen konfigurazio-fitxategia zehazten du; aipatu ezean, `site/site.nt` irakurtzen du.
- `setSiteDir(dir)` metodoak gunearen direktorioa zehazten du; berez, `site` da.
- `setUiDir(dir)` funtzioak osagaien direktorioa zehazten du; lehenetsitako balioa `ui` da.
- `setFromLang(lang)` metodoak iturburu-hizkuntza zehazten du; aipatu ezean, konfigurazioko `from` edo `zh` erabiltzen du.
- `setMode(mode)` metodoak `page`, `app` edo `s3` aukeratzen du; berez, `page` da.
- `setOut(dir)`-ek `page`-ren eta `app`-ren irteera-erro-direktorioa ezartzen du. Konpilazioan, baliabideak maila bereko aldi baterako direktorio batera idazten dira, eta `<out>/<mode>` soilik ordezten da orrialdeak, baliabideak eta osagai-paketeak osatu ondoren. Baliabideen direktorio independenteak batera aldatzen dira; aldaketa huts eginez gero, aurreko egoerara itzultzen da. S3 moduak ez du irteera-direktiorik sortzen edo garbitzen.
- `setCacheDir(dir)` metodoak txantiloien arbaso-direktorioa zehazten du; berez, `.cache/webc-site` da.
- `setImportmap(enable = true)` metodoak konfigurazioko inportazio-mapak erabiltzen diren ala ez kontrolatzen du; berez, aktibatuta dago.
- `setExtensionless(enable)` metodoak baliabide estatikoen hedapena utzita geratzen den ala ez kontrolatzen du; aipatu ezean, konfigurazioko balioa erabiltzen du, eta `s3` moduan, berez, utzita geratzen da.
- `setTran(enable)` kontrolatu egiten du ea itzulpen-deia egin den eraikitzen lehen. S3 moduan itzulpena leihutzeko egiten da lehenetsita, beste moduek `tran` irakurten dute konfiguraziotik.
- `setWriteHistory(enable = true)` kontrolatu egiten du ea orrialdeen historia idetzen den. S3 moduan historia beti irakurketa-moduan mantentzen da.

### Baliabide estatikoak

- `setCdnOut(dir)` ezartzen du lokal mailako eraikuntzaren baliabide-irteza direktorioa.
- `setCdnPrefix(prefix)` metodoak baliabideen helbideen aurrizkia ezartzen du, eta amaierako barra osatzen du.
- `setSuffix(suffix)` metodoak sufiji bateratua zehazten du; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` eta `setBinSuffix` metodoek baliabide mota bakoitza bereizita gainidazten dute.
- `setEmit(emit)` estatu-baliabideen idaztea pertsonalizatzen du. Deiak `(buf, kind, ext, hash)` jaso eta baliabide-gaka erantzuten du. Markdown gak `.md` atzizkia mantendu behar du.
- `setS3Hooks(false)` kanpoko argitaratzaileak bi objektu-multzoak hartzeko aukera ematen du, konfigurazioan definitutako argitaratze-erretxinak baztertuz.
- `setConcurrency(n = 16)` baliabide pertsonalizatuen idazte-erretxinen aldi bereko exekuzio-kopurua mugatzen du. Barneko memoriako eta diskoan idazteak zuzenean exekutatzen dira.

### Aurrebista eta atzera-deiak

- `setPreview(enable)` metodoak aurrebista-zerbitzu lokal bat abiarazten du eraikuntza amaitu ondoren.
- `setHost(host)` eta `setPort(port)` metodoek aurrebistaren entzute-helbidea eta ataka zehazten dituzte; aipatu ezean, konfigurazioko `preview.host` eta `preview.port` erabiltzen dira.
- `setTranslate(translate)` metodoak itzulpen-funtzio bat erregistratzen du. Itzulpena aktibatuta dagoenean, `translate(conf)` deitzen da eraikuntza aurretik.
- `setPublish(publish)`-ek osagaiak argitaratzeko funtzioa erregistratzen du. `page`-k osagaien ikuspegia aktibatuta badu eta osagai ofizialak baditu soilik deitzen zaio `publish(conf, comp_li, version, dict_map)`-ri. Zeregin honetako `conf.out_dir` balioa idatzi. `dict_map`-ek osagaien direktorioaren arabera eskaintzen ditu deskodetutako hiztegiak.

## Kanpoko argitalpena

`release` inportatu `@webc.site/site`-tik. `const [url, compile] = release(cwd)` erabili gunearen helbidea irakurtzeko; baliabideen domeinua parekatu ondoren deitu `await compile(cdn_prefix, progress)`-ri. Aukerako `progress`-ek fasearen izena eta kopurua jasotzen ditu.

Bi urratsek irakurketa bereko `site.nt` partekatzen dute. Eraikitzaileak `[assets, pages, lang_li]` itzultzen du; deitzaileak kargatzeaz arduratzen da eta gunearen argitalpen-deialdia saltatzen da.

## Eraikuntza-emaitzak

Bideratzeak, erakustaldi

`page` eta `s3` ikonoen, fitxategi estatikoen eta zerbitzari-hariaren script-aren sorkuntza-prozesu bera partekatzen dute. Fitxategi estatikoak eta konfigurazioko estiloak batera egiaztatzen dira; zirriborro-baliabideetara zuzentzen duten esteka sinbolikoek eraikuntza eteten dute. Diskoaren gaineko eraikuntzak fitxategi estatiko arruntak zuzenean kopiatzen ditu; sortutako ikonoak irteera-direktorioan soilik idazten dira. `page`-ren osagai-paketeak zuzenean kontsumitzen ditu memorian dauden deskarga-zerrenda eta fitxategiak. Negozio-gune arruntek ez dute osagai-direktoriorik ezta demo-sarrerarik sortzen. `app`-ek hizkuntzaz hizkuntza serializatzen ditu orri-datuak; enpaketatzea amaitzean, datuak parametro gisa idazten ditu script offlinean, enpaketatzaileak gune osoaren orri-datuak analiza ez ditzan.

`await job.build()` metodoak eraikuntza honen laburpena itzultzen du:

- `mode`: uneko eraikuntza-modua.
- `page` eta `app` `out_dir` eta `cdn_out_dir` itzultzen dituzte.
- S3 moduak `s3: [assets, pages]` itzultzen du. Biak, hurrenez hurren, baliabide-domeinu independenteari eta gune nagusiari dagozkie; objektu-gakoaren arabera `[Buffer, MIME mota, laburpen osoa?]` gordetzen da. Baliabide-idazle integratuak laburpen osoa ematen dio argitaratzaileari berrerabiltzeko; orrien eta idazketa pertsonalizatuen emaitzen laburpena argitaratzaileak kalkulatzen du. Orri nagusiaren gakoa `index.html` da; hizkuntza-orri nagusien eta dokumentuen gakoak `zh` eta `zh/doc/dev` bezalakoak dira, eta mota `text/html; charset=utf-8` da.
- `comp_li`: eraikuntzan parte hartzen duten osagaien izenen zerrenda.
- `lang_li`: webgune honetako hizkuntzen zerrenda, hizkuntza-menuaren arabera ordenatuta.
- `route_li`: orrialdeen irteera-bideen zerrenda, hizkuntza-aurrizkiak kenduta.
- `lang_hash_li`: hizkuntza bakoitzerako `[i18n_hash, data_hash]` baliabide-hash-en zerrenda.
- `cdn_prefix` eskuipenen, datuen, hiztegien eta tipoen baliabide-helbideetarako prefikso komuna da.
- `font_math_key`: formula duten orrialdeek erabilitako letra-tipo matematikoaren helbidea; formula ez badago, kate hutsa da.
- `emit_cnt` eta `dedup_cnt`: idatzitako eta bikoiztasunik gabe utzitako baliabideen kopuruak.
- `page_count`: orrialde estandarizatuen kopurua, hizkuntza-kopioak eta birbideratze-orrialdeak kenduta.
- `any_math`: letra-tipo matematikoak kargatu behar dituzten orrialderik dagoen ala ez.
- `favicon_generated`: gunearen ikonoa berriro sortu den ala ez oraingoan.
- Aurrebista aktibatuta dagoenean, `url` eta `server` ere itzultzen dira; `server.stop()` erabiliz itxi daiteke zerbitzua.

## Gunearen konfigurazioa

Konfigurazio berezkoa `site/site.nt`-tik dator. Oinarrizko atalak:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` gunearen arbaso-helbidea da; `name` eta `author` orrialdeen metadatan erabiltzen dira.
- `from`-ek iturburu-hizkuntza zehazten du. Eraikitzaileak hizkuntza horretako direktoriotik aurkitzen ditu orriak, argitaratze-egoera irakurtzen du eta jatorrizko testuaren azken aldaketaren ordua erregistratzen du.
- `lang.default` bisitarak ez duen hizkuntza batentzat erabiltzen dena adierazten du; lehenetsita `en` da, eta webgunearen hizkuntza zerrendan egon behar du. Hizkuntza aurrerakoik gabeko orrialde bat bisitatzean, lehenengo gordetako aukera dena konparatzen da, ondoren nabigatzailearen hizkuntza, eta azkenik `lang.default` erabiltzen da.
- `lang.order` zerrendaren ordenan goian jarriko diren hizkuntzak adierazten ditu. Aurreko adibidean inglesa eta txinerazko sinplifikoa goian jarri dira; hizkuntza bera ezin da behin baino gehiago adierazi, eta ezgindutakoak saltokatzen dira.
- Gainerako hizkuntzak barruko ordenaren arabera antolatzen dira, eta pertsonalizatutakoak kodearen arabera azkenean. `lang.order` utzita dagoenean, hizkuntza guztiak barruko ordena jarraitzen dute. Eraikitzaileak ordenatutako `LANG_LI` zuzenean sortzen du; ordenak ez du `lang.default` aldatzen.
- `out`-ek irteeraren erro-direktorioa zehazten du.
- `li` Goianeko nabigazio-barrako kanpoko estekak idazteko ordenan konfiguratzeko. Gako-izenak letra xehekin hasten dira, eta letra xeheak, zenbakiak, tireak eta azpimarrak izan ditzakete; [LinkMenu](https://webc.site/zh/ui/LinkMenu) elementuaren ikono-klaseei dagozkie. Balioa HTTP edo HTTPS helbide osoa izan behar da. Hutsik uzten bada, sarbidea ezkutatzen da; elementu bakarra badago, esteka zuzenean irekitzen da.
- Txantiloiek, hiztegiek, sarrera-puntuek eta historiak, hurrenez hurren, gunearen direktorioan daude: `pug/`, `i18n/`, `entry/`, `history.csv`.
- `doc_comp` atalak Markdown dokumentuetan erabiltzen diren osagaiak zehazten ditu; berez, `Code`, `H1`, `Md` eta `O` dira.
- `css` atalak estilo-orri globalen zerrenda adierazten du; `app` moduak baztertzen du.
- `math.font` formulaak dituzten orrialdeetarako kargatzen den letra-tipoen estilo-orria da; `md` dokumentuko estekak, edukiontzia, irudien oinarri-helbidea eta kanpoko estekak leiho berrian irekitzeko portaera kontrolatzen ditu.
- `favicon` webgunearen ikonoaren iturri-fitxategia, atzeko kolorea, marjina, izena eta gaiko kolorea kontrolatzen ditu; `app` moduan ez da ikonorik sortzen.
- `preview.host` eta `preview.port` aurrebistako zerbitzuko balio lehenetsiak dira.
- Lehenetsita, barruko `pug/404.pug` eta `view/http404.js` erabiltzen dira 404 orrialdea iruditzeko; leku-ko `site/pug/404.pug` edo `site/view/http404.js` bidez gainidatz daiteke, eta `site.nt`-n `not_found: false` ezarriz ezginda jar daiteke.

### Helburuko konfigurazioa eta argitalpena

`page`, `app`, `s3` atal bakoitzak modu dagokion konfigurazioa gainidazten du; gune direktorioan dagoen `publish.js`-k, modu lehenetsiz, `{ page, app, s3 }` objektua esportatzen du, eta helburu dagokion konfigurazioan gainidazten da.

- `prefix` baliabide estatikoen helbidearen aurrizkia ezartzen du; `page`-k lehenetsiz `/a/` erabiltzen du, eta `s3`-k webgunearekin jatorri desberdineko helbide bat izan behar du.
- `cdn_out` lokal mailako baliabide-direktorioa ezartzen du, lokal irtezerako soilik erabiltzen da. `suffix` baliabide-atzizkia ezartzen du. Markdown-ek beti `.md` mantentzen du.
- `extensionless` baliabideen sufijoa baztertu edo ez kontrolatzen du.
- `importmap` kanpoko mendekotasunen mapaketa ezartzen du. Izeneek nahiz helbideek `/`-kin amaitu behar dute, edo biek ez dute `/`-rik izan behar. `app` moduan mendekotasun guztiak aldez aurretik paketu behar dira; inportazio-maparik ezin da utzi.
- `publish.js` fitxategian `s3.publish(assets, pages)` konfiguratu. Eraikitzaileak memoria barruan manifestu osoa biltzen du, eta argitaratze-erretxina amaitu arte itxaroten du. Bi objektu-multzoek bideak gako gisa eta `[Buffer, MIME mota]` balio gisa erabiltzen dituzte. Erretxinarik konfiguratu ez denean, manifestua bakarrik eraikitzen da.
- S3k hizkuntza bakoitzerako HTMLa sortu eta konprimitzen du. Hizkuntza anitzeko estekak gune-mapean idazten dira.
- Lehen pantailako grafikoa [wait.svg](../../src/svg/wait.svg) fitxategian mantentzen da. Konpilazioan SVG bakar bat txertatzen da; `.W:before` eta `.W:after` elementuek `data:` helbide bera partekatzen dute, eta ez da irudi-eskaera gehigarririk behar. Bi eraztunak abiadura desberdinetan biratzen dira, barne-ertzari jariakortasun-sentsazioa emateko. Grafikoaren aldaketek hura erabiltzen duten HTML guztia aldatzen dute.
- /B.js sarrera finkoak inportazio-mapa erregistratzen du lehenik, eta ondoren estiloak eta modulu-eskuituak aldi berean kargatzen ditu. Eskaera guztiak amaitzean, `body` elementutik `W` klasea kentzen du. Sistema efektu dinamikoak murrizteko ezarrita dagoenean, grafikoa geldi geratzen da; eskuituak desgaituta daudenean, berriz, testu estatikoa zuzenean erakusten da.
- Argitaratzean, `Content-Type` objektuaren motaren arabera ezarri. Lehenik, hashtun baliabideak igo. Lehen aldiz konektatzean, idatzi lehenik `B.js`, eta ondoren orrialde arruntak eta hasierako orrialdea. Ondorengo argitalpenetan, hasierako orrialdearen ondoren aldatu `B.js`-ra. Ezarri `/B.js`-rako `Cache-Control: no-store`, eta egin dezala CDNak eta zerbitzuko lan-hariak cachea saihestu.
- `webc site s3 --preview` komandoak orrialdeak eta baliabide estatikoak memoria barruko zuzenean eskaintzen ditu, argitaratze-erretxina saihestuz. Bide nagusia izan ezik, amaieran barra duten helbideek 301 bidez amaieran barrik gabeko helbidera bideratzen dute, eta bilaketa-parametroak mantentzen dituzte.

### Nabigazioa eta bideak

Barruko nabigazioek bidearen arabera zehazten dute behar den alboko menua; testu nagusia eta alboko menua paraleloan irakurtzen dira. Helbide bererako alboko menuek eta bilaketek abian dauden eskaerak partekatzen dituzte, eta eskaera azken irakurlea joan ondoren baino ez da eteten. Lineaz kanpoko aplikazioek txertatutako datuak zuzenean irakurtzen dituzte.

`nav` nabigazio-elementuak definitzen ditu; elementu bakoitzak `key`, `href` eta aukerako `match` ditu. `key` itzulpen-gakoari dagokio, `href` helburuko orriaren irteera-bidea da, eta `match` egungo elementua nabarmendu behar den erabakitzeko erabiltzen da.

`route` orrialdeen iturria eta irteera definitzen ditu; elementu bakoitzaren atalak honako hauek dira:

- `src`: iturriko fitxategiaren txantiloia; `{lang}`, `{name}` eta `{path}` onartzen ditu. Baztertuta geratzen bada, irteera soilik duen orri gisa hartzen da.
- `out`: irteera-bidearen txantiloia; `src`-ko marka-eragile bera erabil daiteke.
- `view`: errendatze-ikuspegiaren izena; lehenetsiz `doc` da.
- `ignore`: baztertzeko fitxategi-izenen edo bide erlatiboen zerrenda.
- `rss`: `true` balioa emanez gero, RSS lehenetsia gehitzen da; kanalaren izena ere eska daiteke.
- `back`: itzulerako helburua; `out`, itzulpen-gakoaren `label` eta `mode` (`all` edo `mob`) ditu.
- `href_base`, `dir_base` eta `img_base`: dokumentuko esteken, edukiontziren eta irudien oinarri-helbideak gainidazten ditu.
- `ext_blank`: kanpoko estekak leiho berrian ireki behar diren gainidazten du.

Orriak irteera-bidearen arabera modu egonkorrean ordenatzen dira; irteera bera denean, lehen bat-etorritako iturria bakarrik gordetzen da.

- Argitaratzean, jatorrizko testuaren goialdeko `publish: false` aukerak dagokion errebelatzea, osagaia, hiztegia eta hizkuntza anitzeko indexea baztertzen ditu. Argitaratutako osagai batek edo haren erakustaldik zirriborroa zuzenean edo zeharka erreferentziatzen badu, konpilazioak mendekotasun-katea zerrendatuko du eta prozesua geldiaraziko du.
- Argitaratutako orrialde baten itzulpena falta bada, hutsik badago edo bereizita zirriborro gisa markatuta badago, konpilazioak akatsak laburbilduko ditu eta aurreko argitalpen-direktorioa mantenduko du. Hiztegi batean hitz falta izateak ere argitalpena eragotziko du.
- Garatze modua (`webc dev`): `publish: false` markako orriak eta osagaiak oraindik laburpena, gorputza eta erakustaldia erakusten dituzte, eta txartelan eta goiburuan «Argitatu gabea» etiketa jarrita

## Hizkuntza anitzeko indizea

`site.nt` fitxategian `url` ezarri gune ofizialaren helbide oso gisa, adibidez, `https://webc.site`. `page` eta `s3` moduek gune nagusian hizkuntzaren indizea eta gunearen mapa argitaratzen dituzte. Garapen-zerbitzariak `page` moduaren bidea erabiltzen du. Lineaz kanpoko aplikazioek `index.html` eta `app.js` soilik sortzen dituzte.

- `/llms.txt`-k indizeko sarrera-puntuak hizkuntzaren arabera zerrendatzen ditu, eta lehenetsiz erabiltzen den hizkuntza lehen postuan jartzen du.
- `/zh/llms.txt`-k dokumentuen, blogen eta osagaien arabera taldezkatuak zerrendatzen ditu, izenburuak, laburpenak eta Markdown helbideak barne. Beste hizkuntza batzuetan `zh` dagokion hizkuntza-kodearekin ordezten da.
- `/sitemap.xml` bilatzaileetari bidaltzen den indize nagusia da. Hizkuntza bakoitzak `/zh/sitemap.xml.gz` bezalako fitxategitik hasten da; 50.000 helbideraino edo deskonprimituta 50 MiB-rik gora izatean, `sitemap-2.xml.gz` bezalako zatiketak sortzen jarraitzen du. Despliegunean gzip fitxategiak jatorrizko moduan eskaini behar dira, berriro konprimitu ez daitezen.
- Webgune-mapa erregistro bakoitzak web-orri kanonikoko helbidea baino ez du jasotzen, erabilgarri dauden itzulpenak eta `lang.default`-ra erreferentzia duen `x-default` zerrendatuz. Jatorrizko testuak historia badu, `lastmod` eremua betetzen da. Itzulpenek ez dute independentziako aldaketa-erregistrorik; kasu horretan eremua utzita uzten da.

### Markdown testu nagusia

Iturri-fitxategia duten orrialdeek soilik esportatzen dute testu nagusia. Konpilazioak goialdeko metadatuak kentzen ditu, eta biltegiko fitxategiek eta irudiek `md`-ren oinarrizko helbidea berrerabiltzen dute.

- `page` moduak zuzenean eskaintzen ditu `/zh/index.md`, `/zh/doc/dev.md` eta antzeko fitxategiak. Testu nagusietako orrialdeek elkarri estekak egin diezaiokete bide horien bidez.
- S3 moduak testu nagusia baliabideen bilduman gordetzen du; gakoaren izena `<hash>.md` da, eta mota `text/markdown; charset=utf-8` da. Eraikitzaileak lehenik testu nagusiaren helbidea zehazten du, eta ondoren helbide hori erabiltzen duten orrialdeak eta indexak sortzen ditu.
- `s3` moduan, testu nagusiko dokumentuen arteko estekak dagokien hizkuntzako web-orrialdeetara bideratzen dira, bi dokumenturen fitxategi-izenak elkarren mende ez daitezen. Web-orrialdeak egungo bertsioaren Markdown helbidea eskaintzen du.

Lehen pantailan eta ondorengo nabigazioetan, ikuspearen zenbakiaren arabera partekatzen dira modulu-karga zereginak. Artikuluak aldatzean, dagoeneko kargatutako ikuspearen kodea berrerabiltzen da; orriaren edukia eta muntatze-egoera oraindik uneko orriak kudeatzen ditu. Kargatzeak huts egiten badu, hurrengo nabigazioan modulua berriz eskatuko da.

Web-orriek `rel="describedby"` bidez hizkuntza-indizera estekatzen dute, eta `rel="alternate" type="text/markdown"` bidez testu nagusira. Orria edo hizkuntza aldatzean, helbide ofiziala, hizkuntzen arteko estekak, partekatze-laburpena eta datu egituratuak batera eguneratzen dira. 404 orria `noindex` gisa markatzen da.

Formatu erreferentziak: [llms.txt proposamena](https://llmstxt.org/), [gune-mapien protokoloa](https://www.sitemaps.org/protocol.html) eta [Google-ren hizkuntza anitzeko web-orrien gida](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Fitxategi publikoak

Proiektuaren oinarrizko direktorioan `public/` webgunearen oinarrizko bidea da. Garatzean Rsbuild-ek fitxategiak ematen ditu, `page`-k irteza direktorioko kopiatzen ditu, S3 moduan webgune nagusiaren objektu-bilketan irakurten ditu. Offline aplikazioak ez ditu fitxategi hauek.

- Webguneko ikonoa webgunearen direktorioan `logo.svg` irakurtzen da. Lokal eraikitzean iturri-fitxategia `public/favicon.svg` gisa kopiatzen da. S3 moduan memoria-objektu izen berekoa sortzen du. Bi moduek `favicon.ico`, PNG eta aplikazio-manifestoa sortzen dute. Nabigailak `/favicon.ico`-tik irakurten du etiketa-orriko ikonoa.
- Garapen-zerbitzariak bideak eskaneatzean iturburu-testua bakarrik irakurtzen du; orri, direktorio edo index batera sartzean bakarrik irakurtzen du dagokion hizkuntzako itzulpena. Itzulpenak eta itzulpen-faltaren emaitzak hurrengo eskaneamendura arte gordetzen dira cachean. Argitaratu aurretik, orri guztien itzulpenak egiaztatzen jarraitzen da.
- Garapen-zerbitzariak gunearen, osagaien eta hedapen-direktorioen denbora laburreko gordetzeak eskaneatze bakar batean biltzen ditu. Eskaneatzeak hurrenez hurren exekutatzen dira, eta arrakasta izanez gero, bideratzailea aldatzen da. Konfigurazioa okerra bada, uneko orria mantentzen da; zuzendu eta gero berriz gorde besterik ez da egin behar berriro saiatzeko.
- Garapen-zerbitzariak ikonoaren iturri-fitxategia zaintzen du. Gorde bezain laster, ikonoa automatikoki berrsortzen da eta orria freskatzeko jakinarazpena bidaltzen da. SVGa aldi batean deskonposatu ezin bada, aurreko bertsioa mantentzen da, eta zuzendu ondoren eguneratzen jarraitzen da.
- Aplikazio-zerrendak 192 eta 512 pixeleko ikonoak eskaintzen ditu: bata gardenekoa eta bestea mozteko modukoa. Ikono moztuak eta Apple-ren ukipen-ikonoak `favicon.bg` erabiltzen dute atzeko kolore gisa. `favicon.pad` 64 unitateko koadroko alde bakarreko marjina adierazten du; lehenetsiz 12 da. Ikono moztuak gutxienez 14ko marjina izan behar du, forma karratuaren lau izkinak [eraztun seguruaren barruan](https://www.w3.org/TR/appmanifest/#icon-masks) geratzeko.
- Bidali ikonoaren iturri-fitxategia, webgunearen konfigurazioa eta eskuz mantentzen diren fitxategi publikoak. `public/`-n automatikoki sortutako ikonoak eta aplikazio-zerrendak ez dira bidali behar; fitxategi-izenak proiektuaren erroko `.gitignore`-n ageri dira.
- Lehen aldiz abiaraztean, falta den `robots.txt` sortzen da; ondoren, eskuz egindako aldaketak mantentzen dira. Domeinua aldatzean, eguneratu bere barruko webgune-maparen helbidea ere.
- Domeinuaren egiaztapen-fitxategia `public/`-n jar daiteke。 Webgune-mapa eta RSS bideen arabera sortzen dira, eta ez dute eskuz mantendu behar。

## Laguntza-esportazioak

Bidearen arabera inportatzean, eraikuntzarako ataraldi laguntzaile hauek ere eskuragarri jartzen dira:

- `@webc.site/site/conf.js`-ko `confLoad(options)`-ek: parametroak `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` eta `importmap` dira, eta gunearen konfigurazio normalizatua itzultzen du.
- `@webc.site/site/dev.js`-k lehenetsiz garapen-zerbitzaria abiarazteko funtzioa esportatzen du; parametroak `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` eta `host` dira.
- `@webc.site/site/route.js` fitxategiko `routeScan(conf)` funtzioak `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }` itzultzen du. Iturburu-fitxategia duten orrietan, testu nagusia `page.source.text(lang)` bidez irakurtzen da. Lehen `text.get(lang)` deitzen zen tokietan, orain funtzio hori deitu behar da; itzulpenik dagoen egiaztatzeko, `undefined` balioarekin alderatu behar da.
- [Komando-lerroko tresna](https://www.npmjs.com/package/@webc.site/cli) itzulpenetarako eta osagaien argitalpenetarako atzera-kateak konfiguratu ditu.
