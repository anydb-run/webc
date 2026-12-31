# Viðmót fyrir vefsmíði

Byggðu Markdown-skjöl og sýningu á íhlutum sem fjöltyngt kyrran vef eða afskiptavirkni. Netstaðan býður upp á fyrirframgerðar síður, gagnvirkar íhluti sem hlaðnir eru að kröfu, efnisyfirlit sem líkön skila og þjappaða vefsvæðiskort.

Flýttu inn `init` úr `@webc.site/site` og sendu inn rót verkefnisins. Hver köll á `init(cwd)` býr til sjálfstætt verkefni. Kallaðu `setXxx` að kröfu og keyrðu síðan `await job.build()`. Sjálfgefið er lesið úr `site/site.nt` og smíðaaðferðin er `page`. Allar stillinga-aðferðir skila núverandi verkefni og má kalla þær í keðju.

## Notkun

Sýnidæmið er tekið úr [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Smíðar úttak kyrrstæðra síðna án þýðingar eða söguuppskráningar
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Aðferðir verkefnis

### Inntak og smíðaaðferð

- `init(cwd = process.cwd())` býr til sjálfstætt smíðaverkefni.
- `setConf(path)` ákveður aðlögunarskrá vefsíðunnar; ef ekkert er gefið upp er lesið úr `site/site.nt`.
- `setSiteDir(dir)` ákveður möppu vefsíðunnar; sjálfgefið er `site`.
- `setUiDir(dir)` ákveur möppu íhlutanna. Sjálfgefið gildi er `ui`.
- `setFromLang(lang)` ákveður upprunatungumálið; ef ekkert er gefið upp er notað `from` eða `zh` úr aðlöguninni.
- `setMode(mode)` velur `page`, `app` eða `s3`; sjálfgefið er `page`.
- `setOut(dir)` stillir úttaksrót fyrir `page` og `app`. Við smíði er skrifað í tímabundið skráarsafn á sama stigi; `<out>/<mode>` er aðeins skipt út þegar síður, auðlindir og íhlutapakkar eru allir tilbúnir. Skráarsöfn sjálfstæðra auðlinda eru skipt um samtímis og ferlið er afturkallað ef skiptingin mistekst. S3-stillingin býr hvorki til né hreinsar úttaksskráarsafn.
- `setCacheDir(dir)` ákveður rót skammtækisins; sjálfgefið er `.cache/webc-site`.
- `setImportmap(enable = true)` stjórnar því hvort innflutningsvörpun úr aðlöguninni sé notuð; sjálfgefið er virkt.
- `setExtensionless(enable)` stjórnar því hvort endingum kyrrstæðra auðlinda sé sleppt; ef ekkert er gefið upp er notað gildið úr aðlöguninni. Við `s3` er þetta sjálfgefið.
- `setTran(enable)` stýrir því hvort þýðingar-afturkall sé keyrt fyrir smíðun. S3-stillingin sleppir þýðingum sem staðalatriði en aðrar stillingar lesa `tran` úr uppsetningunni.
- `setWriteHistory(enable = true)` stýrir því hvort sögu síðna sé skráð. S3-stillingin les söguna alltaf aðeins.

### Kyrrstæðar auðlindir

- `setCdnOut(dir)` stillir úttaksskrána fyrir staðbundnar smíðar á auðlindum.
- `setCdnPrefix(prefix)` ákveður forskeyti slóða auðlinda og bætir við hallarstreng í lokin.
- `setSuffix(suffix)` ákveður sameiginlegt eftirnavn. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` og `setBinSuffix` yfirskrifa eftirnavn fyrir viðkomandi auðlindargerð.
- `setEmit(emit)` sérsníður skráningu kyrrra auðlinda. Afturkallið tekur við `(buf, kind, ext, hash)` og skilar auðlindarlykli. Markdown-lyklar verða að halda áframenduninni `.md`.
- `setS3Hooks(false)` gefur ytri gefanda vald á báðum hlutahópum og sleppir útgáfutilköllum í stillingunni.
- `setConcurrency(n = 16)` takmarkar fjölda samleiðra skriftilkalla eiginlegra gjafaeinda. Inbyggð skrif í minni og á drif framkvæmast beint.

### Forskoðun og ábendingar

- `setPreview(enable)` ræður staðbundinn forskoðunarþjón eftir smíði.
- `setHost(host)` og `setPort(port)` ákvarða hlustunarfangsl og hafnarspjald fyrir forskoðun; ef ekkert er gefið upp eru notuð `preview.host` og `preview.port` úr aðlöguninni.
- `setTranslate(translate)` skráir þýðingarfall. Þegar þýðing er virkjuð er `translate(conf)` kallað fyrir smíði.
- `setPublish(publish)` skráir fall til að birta íhluti. `publish(conf, comp_li, version, dict_map)` er aðeins kallað ef `page` hefur virkjað sýn á íhluti og opinberir íhlutir eru til. Vinsamlegast skrifaðu `conf.out_dir` fyrir þetta verkefni. `dict_map` veitir greind orðabók samkvæmt skráarsafni íhlutanna.

## Ytri birting

Flyttu inn `release` úr `@webc.site/site`. Notaðu `const [url, compile] = release(cwd)` til að lesa veffræga, samræmið auðlindaheimilinu og hafið svo `await compile(cdn_prefix, progress)`. Valfrágar `progress` tekur heiti stigs og fjölda.

Þau tveggju skrefin deila sömu upplösun úr `site.nt`. Smíðillinn skilar `[assets, pages, lang_li]`; hvetillinn ber ábyrgð á upplögum og sleppir útgáfueftirlýsingum staðarins.

## Smíðaniðurstöður

Gagnleiðsla, kynbirtur og orðabók deila útgáfusviði. Sýningsstaðir skanna frá formlegum einingum og inngangi staðar; viðskiptastaðir safna einingum eingöngu eftir vísunum staðarins. Bein eða óbein vísun í endurkrasgreindar berir upp á ráðverkakæð. Servarhliðarsíðugerð og dreifing eininga endurnýtir sömu orðabók. Framleiðslugerð veitir pakkaforriti inngangslyskrifbeiningu beint og lesur skrifmál og stillingar frá ráðverkamynd inngangs. Einungis þróunartjónusta og `webc gen` skrifa í `site/.gen`.

`page` og `s3` deila útbúnaðarflæði fyrir íkennitök, stilltu skrár og þjónusturáðasíðuskrafs. Stilltar skrár og stillingar í stillingunum greinagreiðar saman; hlekkur sem vísur í endurkrasgreindar auðlindir stöðvar smíð. Hnitfletismíð ferjar beint venjulegar stilltar skrár og myndað íkennitök skrifast eingöngu í úttaksmöppu. Einingapakkur `page` notkar beint niðurlögðskrá og skrár í minni. Venjulegir viðskiptastaðir mynda ekki einingamöppu eða kynbirtur-inngang. `app` raðar upp síðugögnum með máli í senn og skrifar gögnin sem viðföng í afnetta skjalafræði eftir pökkun, til að forðast að pakkaforrit lesi allt síðugögn heilsaða.

`await job.build()` skilar yfirliti yfir núverandi smíði:

- `mode`: núverandi smíðaaðferð.
- `page` og `app` skila `out_dir` og `cdn_out_dir`.
- S3 hamur skilar `s3: [assets, pages]`. Þau tveir samsvara sjálfstæðri auðlindaheimilis og aðalstaði, varðveitt eftir hlutklyfjum sem `[Buffer, MIME gerð, fullkomin upprif?]`. Íbyggð auðlindaskrifti veitir fullkomna upprifu til að útgáfuforriti endurnýtist; síður og eigin skriftaniðurstöður – útgáfuforrit útbýr upprifu. Vörríkusíðuklyfur er `index.html`; mál-vörríkusíða og skjalfræðiklyfjar hafa form sem `zh`, `zh/doc/dev`, gerðin `text/html; charset=utf-8`.
- `comp_li`: listi yfir nöfn íhluta sem tekin var með í smíðuna.
- `lang_li`: Listi yfir tungumál á staðnum, raðað samkvæmt röð tungumálavalmyndarinnar.
- `route_li`: listi yfir úttaksslóðir síðna án forskeyta tungumáls.
- `lang_hash_li`: listi yfir auðlindahashi fyrir hvert tungumál á forminu `[i18n_hash, data_hash]`.
- `cdn_prefix` er sameiginlegt forskeyti auðlindafanga fyrir skriftir, gögn, orðabækur og leturgerðir.
- `font_math_key`: slóð að stærðfræðiletri sem notað er á síðum með formúlum; ef engar slíkar síður eru er þetta tómur strengur.
- `emit_cnt` og `dedup_cnt`: fjöldi skrifaðra auðlinda áður og eftir tvítekningaeyðingu.
- `page_count`: fjöldi staðlaðra síðna, án tungumálasafna og endurstýringarsíðna.
- `any_math`: hvort til séu síður sem þurfa að hlaða stærðfræðiletri.
- `favicon_generated`: hvort vefsvæðistáknið hafi verið endurskapað í þessari smíði.
- Þegar forskoðun er virkjuð eru `url` og `server` aukalega skilað; lokaðu þjóninum með `server.stop()`.

## Vefsíðuaðlögun

Sjálfgefin aðlögun kemur úr `site/site.nt`. Grunneiginleikar:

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

- `url` er rótarslóð vefsíðunnar, en `name` og `author` eru notuð fyrir upplýsingar um síðuna.
- `from` ákveur upprunamálið. Smiðurinn finnur síður í möppunni fyrir það mál, les útgáfustöðu og skráir breytingartíma upprunatextans.
- `lang.default` tilgreinir hvaða tungumál er notað þegar heimsækir hefur engin samsvöruð tungumál, sjálfgefið `en`, verður að vera í tungumálista staðarins. Þegar heimsótt er síða án tungumálsbóta, er fyrst leitast við vistuð val, næst tungumál vafans, og loks notað `lang.default`.
- `lang.order` skilgreinir hvaða tungumál eru í efstu röð í röð listans. Í dæminu hér ofar eru enska og einföld kínverska í efstu röð, sama tungumál má aðeins tilgreina einu sinni, og tungumál sem ekki eru virkuð eru sleppt yfir.
- Önnur tungumál eru raðsett eftir innbygginni röð, eigin tungumál eru raðsett aftast eftir kóða. Ef `lang.order` er sleppt, fylgja öll tungumál innbygginni röð. Byggingarforritið myndar beint raðsett `LANG_LI`, raðun breytir ekki `lang.default`.
- `out` ákveur rótútgáfumöppuna.
- `li` Stilla úttengsl í efsta valmyndaröðinni eftir innskriftarröð. Lykilheiti byrja á litlum bókstaf og geta innihaldið litla bókstafi, tölur, bandir og undirstreka, og samsvara táknaflokknum í [LinkMenu](https://webc.site/zh/ui/LinkMenu). Gildið er fullkomin HTTP- eða HTTPS-vettvangsheimild. Ef gildið er autt er inngangurinn falið; ef aðeins eitt atriði er til staðar er tenglinum opnað beint.
- Forskriftir, orðabækur, inngangar og söguskrá eru í `pug/`, `i18n/`, `entry/` og `history.csv` í möppu vefsvæðisins.
- `doc_comp` ákveður íhlutina sem notaðir eru fyrir Markdown-skjöl; sjálfgefið eru `Code`, `H1`, `Md` og `O`.
- `css` er listi yfir almennt stílskjöl og er hunsað í `app`-aðferð.
- `math.font` er leturgerðastíll sem er hlaðinn inn á síður með formúlum, `md` stjórnar grundvallarheimildum fyrir tengla, efnisyfirlit og myndir í skjalinu, auk þess á hvaða hátt ytri tenglar opnast í nýjum glugga.
- `favicon` stjórnar upprunaskrá síðumerkisins, bakgrunnsliti, svigrúmi, nafni og þemaliti. Í `app`-stillingu er ekkert mörkumerk búið til.
- `preview.host` og `preview.port` eru sjálfgefnir gildir fyrir forskoðunarþjóninn.
- Sjálfgefin notkun er innbyggt `pug/404.pug` og `view/http404.js` til að málma 404-síðu, má yfirrita í staðbundnu `site/pug/404.pug` eða `site/view/http404.js`, má einnig slökkva á með því að setja `not_found: false` í `site.nt`.

### Markstillingar og birting

Deilur `page`, `app`, `s3` eiga um stillingar samsvarandi hamla; `publish.js` í vefsíðumáli gefur sjálfgefin út `{ page, app, s3 }` hlut, sem er sameinuð í samsvarandi markaðarstillingu.

- `prefix` setur forskeyti fyrir heimildir kyrrstæfrafanga. Sjálfgefið gildi fyrir `page` er `/a/`, en fyrir `s3` verður að nota heimild sem er á öðrum upprunastað en síðan.
- `cdn_out` stillir staðbundna auðlindaskrá og er aðeins notuð við staðbundna úttak. `suffix` stillir endingu auðlinda. Markdown heldur alltaf áframenduninni `.md`.
- `extensionless` ákvarðar hvort endingu gagna skuli sleppt.
- `importmap` setur kortlagningu ytri háðan. Bæði nöfn og heimildir verða að enda á `/` eða ekki enda á `/`. Í `app`-stillingu verður að pakka öllum háðum fyrirfram og ekki má halda innflutningskortlagningu.
- Stilltu `s3.publish(assets, pages)` í `publish.js`. Byggjinn safnar fullum lista í minni og bíður eftir því að útgáfutilköllum takist niður. Báðir hlutahopir nota slóð sem lykil og `[Buffer, MIME gerð]` sem gildi. Ef ekkert tilkall er stillt er einungis byggt.
- S3 framleiðir og þjappa HTML fyrir hvert tungumál. Flertungumálsleinkar skrifast í vefsímaport.
- Myndin á fyrstu skjánum er varðveitt í [wait.svg](../../src/svg/wait.svg). Við samansetningu er aðeins einn SVG innfelldur, og `.W:before` og `.W:after` deila sama `data:`-fangfangi, þannig að engin viðbótarbeiðni um mynd er nauðsynleg. Hringirnir tveir snúast á mismunandi hraða svo innri kanturinn gefur hreyfiskynjun. Breytingar á myndinni hafa áhrif á allt HTML sem notar hana.
- Fasti inngangurinn `/B.js` skráir fyrst innflutningsvörpunina og hleður síðan stíl- og einingaskriftum samtímis. Þegar allar beiðnir eru búnar er `W`-flokkurinn fjarlægður úr `body`. Þegar kerfið er stillt til að draga úr hreyfimyndum stöðvast myndin, og þegar skrifum er lokað er stöðugur texti sýndur beint.
- Við birtingu er `Content-Type` stillt eftir tegund hlutarins. Hlekkjaðu fyrst á hash-aðganginn. Við fyrstu tengingu skaltu fyrst skrifa `B.js`, síðan venjulegu síðurnar og forsíðuna. Við síðari birtingu skaltu skipta yfir í `B.js` eftir forsíðuna. Stilltu `Cache-Control: no-store` fyrir `/B.js` og tryggðu að CDN-ið og vinnsluþræðir þjónsins sleppi yfir skiljun.
- `webc site s3 --preview` veitir síður og stöðugar ressursir beint úr minni og sleppir útgáfutilköllum. Undan rótarslóð, slóðir með hallstreng í enda vísa með 301 á samsvarandi slóð án hallstrengs og varðveita spurningsbreytur.

### Leiðsögn og leiðir

Innan vefsíðunnar er hliðarstikinn ákveðinn eftir leiðinni og aðalefnið og hliðarstikinn eru lesin samhliða. Hliðarstikinn og leitin sama slóð deila heiðandi beið; beiðnin er ekki stöðvuð fyrr en síðasti lesandinn hefur lokið. Ótengdar forrit lesa innbyggð gögn beint.

`nav` skilgreinir leiðsöguliði. Hvert lið inniheldur `key`, `href` og valfrjálsa `match`. `key` samsvarar þýðingarlykli, `href` er úttaksleið marksíðunnar og `match` er notað til að ákvarða hvort núverandi liður sé framhættur.

`route` skilgreinir uppruna og úttak síðna. Fæturnir í hverju liði eru eftirfarandi:

- `src`: sniðmát upprunaskrár, styður `{lang}`, `{name}` og `{path}`. Ef ekkert er tilgreint er talið að síðan hafi aðeins úttak.
- `out`: sniðmát úttaksleiðar, má nota sömu staðgengla og í `src`.
- `view`: nafn sýnar sem skal endurgera, sjálfgefið `doc`.
- `ignore`: listi yfir skráarnöfn eða hlutfallslegar leiðir sem skulu sleppast.
- `rss`: ef gildið er `true` er sjálfgefið RSS búið við. Það má einnig gefa upp nafn rásar.
- `back`: mark afturhnappans, inniheldur `out`, þýðingarlykilinn `label` og `mode` (`all` eða `mob`).
- `href_base`, `dir_base` og `img_base`: yfirskrifa grundvallarheimildir fyrir tengla, efnisyfirlit og myndir í skjalinu.
- `ext_blank`: yfirskrifa hvort ytri tenglar eigi að opnast í nýjum glugga.

Vefsíður eru raðaðar stöðugt eftir úttaksleið, og fyrir sama úttak er aðeins haldið á fyrsta samsvörunu uppruna.

- Við birtingu útilokar `publish: false` í upphafsstraum textans viðkomandi leið, íhlut, orðabók og margtungumálavísitala. Ef opinber íhlutur eða sýning hans vísar beint eða óbeint í drög, skráir smíðin háðakeðjuna og stöðvar ferlið.
- Ef þýðing birtu síðu vantar, er tóm eða er sérstaklega merkt sem drög, safnar smíðin saman villum og varðveitir upprunalegt birtinguskráarsafn. Vantar orð í orðabókina kemur einnig í veg fyrir birtingu.
- Þróunarhamur (`webc dev`): Vefsíður og hlutar merktir `publish: false` sýna samtengslitengingar, aðaltexta og dæmi og bera merkið „Ekki gefið út" á kortum og titlum, en falla ekki í `llms.txt`, `sitemap.xml` eða RSS. Vantar umslíðar hafa ekki áhrif á að skoða núverandi mál; að heimsækja umslíðaða skjal- eða bloggsið á mállíð skilar 404.

## Fjöltyngt efnisyfirlit

Í `site.nt` skal stilla `url` á fulla slóð opinbers vefsíðunnar, til dæmis `https://webc.site`. Bæði `page` og `s3` birta tungumálavísitölu og vefsvæðiskort á aðalvefsíðunni. Þróunarsérþjónninn notar slóðir `page`. Frátekinn forrit skilar aðeins `index.html` og `app.js`.

- `/llms.txt` listar innganga efnisyfirlitsins eftir máli og sjálfgefið mál heimsóknar er í fyrsta sæti.
- `/zh/llms.txt` flokkar efnið í skjöl, bloggfærslur og íhluti og listar titla, innganga og Markdown-netfang. Í öðrum málum er `zh` skipt út fyrir viðeigandi málkóða.
- `/sitemap.xml` er heildarefnisyfirlitið sem send er til leitarvéla. Fyrir hvert mál er byrjað á skrá eins og `/zh/sitemap.xml.gz`. Þegar fjöldi netfanga fer yfir 50.000 eða aflað stærðin fer yfir 50 MiB er haldið áfram með skiptingarskrám eins og `sitemap-2.xml.gz`. Við útbreiðslu eru gzip-skrárnar birtar óbreyttar til að forðast endurþjöppun.
- Hver færsla í sitemap inniheldur aðeins staðlaðan vefsíðuheimila, telur upp tiltækar þýðingar og `x-default` sem bendir á `lang.default`. Ef frumtexti hefur breytingasögu er `lastmod` skráð. Ef þýðingar

### Markdown-aðalefni

Aðeins síður sem bera með sér upprunaskrár eru fluttar út með aðalefni. Við smíði er yfirgripsupplýsingum í hausnum eytt, og geymsluskrár og myndir endurnýta grunnslóð `md`.

- `page` veitir beint skrár á borð við `/zh/index.md` og `/zh/doc/dev.md`. Aðalefni getur tengst hvort öðru með þessum slóðum.
- S3-haefið setur innihald í ressursasafnið, lykillinn `<hash>.md`, gerðin `text/markdown; charset=utf-8`. Byggjinn ákveður fyrst slóð innihalds og framleiðir síðan síður og yfirlit sem vísa á hana.
- Í `s3`-stillingu vísa innbyrðis tengingar milli skjala í aðalefninu á vefsíður viðkomandi tungumála, svo skráarnöfn tveggja skjala treystist ekki á hvort annað. Vefsíðan veitir slóð að Markdown-útgáfu núverandi útgáfu.

Fyrsti skjár og eftirfarandi ferðir deila hleðsluuppgjörðum eftir sýnarnúmeri. Við skiptingu á greinum er hlaðinn sýnikóði endurnýtur, en efni og festisstaða er áfram stjórnað af núverandi blaði. Eftir mistök við inntöku endurgerist leiðslan við næstu ferð.

Vefsíður vísa með `rel="describedby"` í efnisyfirlitið fyrir málið og með `rel="alternate" type="text/markdown"` í aðalefnið. Þegar skipt er um síðu eða mál uppfærast staðlaða netfangið, gagnkvæmar tenglar milli mála, deilingarsamantekt og staðlað gögn samhæft. 404-síðan er merkt með `noindex`.

Sniðheimildir: [llms.txt-tilskipunin](https://llmstxt.org/), [sniðmát vefsvæðiskorta](https://www.sitemaps.org/protocol.html) og [leiðbeiningar Google um fjöltyngdar vefsíður](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Opinberar skrár

`public/` í rót verkefnisins samsvarar rótarslóð vefsins. Við þróun veitir Rsbuild skrárnar, `page` afritar þær í úttaksskrána en S3-stillingin les þær inn í hlutasafn aðaldómennisins. Offline forrit innihalda ekki þessar skrár.

- Vefsíðutákn er lesið úr `logo.svg` í vefsíðuskránni. Við staðbundna smíðun er upprunaskráin afrituð sem `public/favicon.svg`. S3-stillingin býr til hlut með sama nafni í minninu. Báðar stillingarnar búa einnig til `favicon.ico`, PNG-mynd og forritaskrá. Vafri les flipatáknið úr `/favicon.ico`.
- Þegar þróunarþjónninn skannar leiðir les hann aðeins frumtextann. Þýðing á viðeigandi tungumáli er lesin þegar farið er á síðu, möppu eða vísitöflu. Bæði þýðingar og niðurstöður vantarþýðinga eru geymdar í skyndiminni fram á næstu skönnun. Þýðingar allra síðna eru enn skoðaðar fyrir útgáfu.
- Hagnýtingartjónin sameinar skráningar sem gerðar eru innan stutts tíma í vefi, einingum og útvíkkunarstockórum í eina skoðun. Skoðunin er framkvæmd í röð, og eftir árangursríka skoðun er skipt um leiðslu. Ef uppsetningin er rang eru núverandi blöð varðveitt, og þarf að leiðréta og skrá aftur til að reyna aftur.
- Þróunarþjóninn fylgist með upprunaskrá síðumerkisins. Eftir vistun eru merkin endurgerð sjálfkrafa og síðan fæst tilkynning um að endurnýja. Ef ekki tekst að greina SVG-skrána í bili er fyrri útgáfa varðveitt og uppfærslur haldast áfram þegar villan er leiðrétt.
- Umsóknarlistinn veitir gagnsæ merki og merki sem hægt er að klippa í stærðunum 192 og 512 pixla. `favicon.bg` er notað sem bakgrunnslit fyrir merki sem hægt er að klippa og Apple-snírtengilamerki. `favicon.pad` táknar svigrúm annars vegar á 64 eininga stóra teikniflötinum, sjálfgefið gildi er 12. Merki sem hægt er að klippa verða að hafa að minnsta kosti 14 eininga svigrúm svo ferkantað myndefni sé einnig innan [hringlaga öryggissvæðis](https://www.w3.org/TR/appmanifest/#icon-masks).
- Sendið inn upprunaskrár síðumerkis, stillingar síðunnar og opinberar skrár sem viðhaldið handvirkt. Sjálfvirkt búin merki og umsóknarlistar undir `public/` þurfa ekki að vera sendir inn, skrárnöfn koma fram í `.gitignore` í rót verkefnisins.
- Við fyrstu ræsingu er `robots.txt` sem vantar búið til og síðan eru handvirkar breytingar varðveittar. Ef léninu er breytt skal uppfæra slóðina á vefsvæðisyfirlitinu í skránni í samræmi við það.
- Það er hægt að setja sannprófunarskrá léns í `public/`. Vefsvæðisyfirlit og RSS eru búin til út frá leiðum og þurfa ekki að viðhalda handvirkt.

## Aukaaflit

Þegar innflutningur fer fram eftir slóð eru eftirfarandi hjálparviðmót fyrir smíði einnig afhent:

- `confLoad(options)` í `@webc.site/site/conf.js`: stikarnir eru `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` og `importmap`. Falið er staðlað stillingavettvangur vefsvæðisins.
- `@webc.site/site/dev.js` útflæðir sjálfgefið byrjunarfall þróunarþjónsins. Stikarnir eru `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` og `host`.
- `@webc.site/site/route.js` inniheldur `routeScan(conf)`: skilar `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Fyrir síður með frumskrár er aðalefnið lesið með `page.source.text(lang)`. Staðir þar sem áður var kallað `text.get(lang)` eru nú breyttir til að kalla þetta fall; við athugun á því hvort þýðing sé til er borið saman við `undefined`.
- [Skipalínutækið](https://www.npmjs.com/package/@webc.site/cli) hefur verið stillt með afturkallum fyrir þýðingar og birtingu íhluta.
