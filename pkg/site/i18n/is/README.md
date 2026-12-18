# Viðmót fyrir vefsmíði

Smíðar vefsíðuaðlögun, Markdown-skjöl, sýnishorn íhluta og opinberar auðlindir í innsettanlegan kyrrstæðan vef og skilar jafnframt gagnvirkum eyjum, tungumálapökkum, vefsvæðisyfirliti og táknum sem hlaðast að kröfu. Stuðningur er fyrir þrír aðferðir: `page`, `app` og `s3`.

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
- `setUiDir(dir)` ákveður möppu íhlutanna; ef ekkert er gefið upp er notað `ui_dir` eða `ui` úr aðlöguninni.
- `setFromLang(lang)` ákveður upprunatungumálið; ef ekkert er gefið upp er notað `from` eða `zh` úr aðlöguninni.
- `setMode(mode)` velur `page`, `app` eða `s3`; sjálfgefið er `page`.
- `setOut(dir)` ákveður rót úttaksins; ef ekkert er gefið upp er notað `out` úr aðlöguninni. Raunverulegt úttak er staðsett í `<out>/<mode>` og við `s3` aukalega í `www` undir því. Smíðin hreinsar úttaksmöppu núverandi aðferðar.
- `setCacheDir(dir)` ákveður rót skammtækisins; sjálfgefið er `.cache/webc-site`.
- `setExt(ext)` stillir endingu slóða síðna; sjálfgefið er tómur strengur. Í `app`-aðferð er engin ending bætt við.
- `setImportmap(enable = true)` stjórnar því hvort innflutningsvörpun úr aðlöguninni sé notuð; sjálfgefið er virkt.
- `setExtensionless(enable)` stjórnar því hvort endingum kyrrstæðra auðlinda sé sleppt; ef ekkert er gefið upp er notað gildið úr aðlöguninni. Við `s3` er þetta sjálfgefið.
- `setTran(enable)` stjórnar því hvort þýðingarábending sé kölluð fyrir smíði; ef ekkert er gefið upp er notað `tran` úr aðlöguninni.
- `setWriteHistory(enable = true)` stjórnar því hvort sögu síðna sé skráð; þegar þetta er slökkt á er aðeins lesið úr núverandi sögu.

### Kyrrstæðar auðlindir

- `setCdnOut(dir)` ákveður úttaksmöppu auðlinda.
- `setCdnPrefix(prefix)` ákveður forskeyti slóða auðlinda og bætir við hallarstreng í lokin.
- `setSuffix(suffix)` ákveður sameiginlegt eftirnavn. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` og `setBinSuffix` yfirskrifa eftirnavn fyrir viðkomandi auðlindargerð.
- `setEmit(emit)` gerir kleift að skilgreina eigin skráningu auðlinda. `emit(buf, kind, ext, hash)` tekur við efni auðlindar, gerðarmerki, endingu og efnishashi og skilar lykli auðlindarinnar. Ef ekkert er gefið upp er auðlindin skrifuð í auðlindamöppuna; við `s3` er aukalega kallað á `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` ákveður fjölda samhliða skráninga auðlinda.

### Forskoðun og ábendingar

- `setPreview(enable)` ræður staðbundinn forskoðunarþjón eftir smíði.
- `setHost(host)` og `setPort(port)` ákvarða hlustunarfangsl og hafnarspjald fyrir forskoðun; ef ekkert er gefið upp eru notuð `preview.host` og `preview.port` úr aðlöguninni.
- `setTranslate(translate)` skráir þýðingarfall. Þegar þýðing er virkjuð er `translate(conf)` kallað fyrir smíði.
- `setPublish(publish)` skráir fall fyrir birtingu íhluta. Í `page`-aðferð er `publish(conf, cacheDir, version)` kallað.

## Smíðaniðurstöður

`await job.build()` skilar yfirliti yfir núverandi smíði:

- `mode`: núverandi smíðaaðferð.
- `out_dir` og `cdn_out_dir`: algildar slóðir að rót vefsíðunnar og möppu kyrrstæðra auðlinda.
- `comp_li`: listi yfir nöfn íhluta sem tekin var með í smíðuna.
- `lang_li`: listi yfir tungumál sem smíðað var fyrir.
- `route_li`: listi yfir úttaksslóðir síðna án forskeyta tungumáls.
- `lang_hash_li`: listi yfir auðlindahashi fyrir hvert tungumál á forminu `[i18n_hash, data_hash]`.
- `pfx_li`: forskeyti fyrir fjórar gerðir auðlinda: `[asset, data, i18n, font]`.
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
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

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
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` er rótarslóð vefsíðunnar, en `name` og `author` eru notuð fyrir upplýsingar um síðuna.
- `from`, `out`, `ui_dir` og `ext` gefa sjálfgefna gildi fyrir smíði sem hægt er að yfirskrifa með aðferðum verkefnis.
- `pug`, `view`, `i18n`, `entry`, `history` og `public` eru staðsetningar í hlutfalli að möppu vefsíðunnar eða rót verkefnisins.
- `doc_comp` ákveður íhlutina sem notaðir eru fyrir Markdown-skjöl; sjálfgefið eru `Code`, `H1`, `Md` og `O`.
- `css` er listi yfir almennt stílskjöl og er hunsað í `app`-aðferð.
- `math.font` er leturgerðastíll sem er hlaðinn inn á síður með formúlum, `md` stjórnar grundvallarheimildum fyrir tengla, efnisyfirlit og myndir í skjalinu, auk þess á hvaða hátt ytri tenglar opnast í nýjum glugga.
- `favicon` stjórnar upprunaskrá síðumerkisins, bakgrunnsliti, svigrúmi, nafni og þemaliti. Í `app`-stillingu er ekkert mörkumerk búið til.
- `preview.host` og `preview.port` eru sjálfgefnir gildir fyrir forskoðunarþjóninn.
- `not_found.view` ákvarðar sýn 404-síðunnar. Ef ekkert er tilgreint er athugað hvort `pug/404.pug` sé til.

### Markstillingar og birting

`page`-, `app`- og `s3`-hlutarnir yfirskrifa stillingar fyrir samsvarandi stillingar. JS-einingin sem `publish` vísar út á flytur sjálfgefið hlutinn `{ page, app, s3 }` og sameinar hann við markstillingarnar.

- `prefix` setur forskeyti fyrir heimildir kyrrstæfrafanga. Sjálfgefið gildi fyrir `page` er `/a/`, en fyrir `s3` verður að nota heimild sem er á öðrum upprunastað en síðan.
- `cdn_out` setur úttaksmöppu fyrir kyrrstæf gögn, `suffix` setur endingu gagna og `ext` setur endingu síðuleiða.
- `extensionless` ákvarðar hvort endingu gagna skuli sleppt.
- `importmap` setur kortlagningu ytri háðan. Bæði nöfn og heimildir verða að enda á `/` eða ekki enda á `/`. Í `app`-stillingu verður að pakka öllum háðum fyrirfram og ekki má halda innflutningskortlagningu.
- `s3.upload` tekur við gagna lykli, efni og MIME-gerð, til að hlaða kyrrstæfum gögnum upp. Ef ekkert er tilgreint eru gögnin aðeins skrifuð í staðbundna möppu.

### Leiðsögn og leiðir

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

Markdown-síður með `publish: false` í Frontmatter eru slepptar. Síður eru raðaðar eftir úttaksleið með stöðugri röðun og aðeins fyrsta upprunaskráin sem passar við tiltekið úttak er varðveitt.

## Opinberar skrár

`public/` í rót verkefnisins samsvarar rótarslóð vefsíðunnar. Í þróun veitir Rsbuild skrárnar beint, en við smíði `page` og `s3` eru þær afritaðar í rótarslóð síðunnar. Í ótengdri `app` eru þessar skrár ekki innifaldar.

- Síðumerkið er sjálfgefið lesið úr `site/logo.svg`. Hægt er að nota `favicon.src` til að tilgreina slóð í hlutfalli við stillingarskrá síðunnar. Við smíði er upprunaskráin afrituð eins og hún er sem `public/favicon.svg` og `favicon.ico`, PNG-skrá og umsóknarlisti eru einnig búin til. Vafri les gluggamerkið frá `/favicon.ico`.
- Þróunarþjóninn fylgist með upprunaskrá síðumerkisins. Eftir vistun eru merkin endurgerð sjálfkrafa og síðan fæst tilkynning um að endurnýja. Ef ekki tekst að greina SVG-skrána í bili er fyrri útgáfa varðveitt og uppfærslur haldast áfram þegar villan er leiðrétt.
- Umsóknarlistinn veitir gagnsæ merki og merki sem hægt er að klippa í stærðunum 192 og 512 pixla. `favicon.bg` er notað sem bakgrunnslit fyrir merki sem hægt er að klippa og Apple-snírtengilamerki. `favicon.pad` táknar svigrúm annars vegar á 64 eininga stóra teikniflötinum, sjálfgefið gildi er 12. Merki sem hægt er að klippa verða að hafa að minnsta kosti 14 eininga svigrúm svo ferkantað myndefni sé einnig innan [hringlaga öryggissvæðis](https://www.w3.org/TR/appmanifest/#icon-masks).
- Sendið inn upprunaskrár síðumerkis, stillingar síðunnar og opinberar skrár sem viðhaldið handvirkt. Sjálfvirkt búin merki og umsóknarlistar undir `public/` þurfa ekki að vera sendir inn, skrárnöfn koma fram í `.gitignore` í rót verkefnisins.
- Við fyrstu ræsingu er `robots.txt` sem vantar búið til og síðan eru handvirkar breytingar varðveittar. Ef léninu er breytt skal uppfæra slóðina á vefsvæðisyfirlitinu í skránni í samræmi við það.
- Það er hægt að setja sannprófunarskrá léns í `public/`. Vefsvæðisyfirlit og RSS eru búin til út frá leiðum og þurfa ekki að viðhalda handvirkt.

## Aukaaflit

Þegar innflutningur fer fram eftir slóð eru eftirfarandi hjálparviðmót fyrir smíði einnig afhent:

- `confLoad(options)` í `@webc.site/site/conf.js`: fæturnir eru `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` og `importmap`. Falið er staðlað stillingarskrá síðunnar.
- `@webc.site/site/dev.js` flytur sjálfgefið byrjunarfall þróunarþjóns, fæturnir eru `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` og `host`.
- `routeScan(conf)` í `@webc.site/site/route.js`: skilar `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` í `@webc.site/site/public.js` afritar opinberar skrár og smíðar Service Worker, `faviconWatch(conf, cache_dir, reload)` fylgist með upprunaskrá síðumerkisins.
- `historyRead(csv_path)` í `@webc.site/site/history.js` les síðusögu, `historySync(csv_path, item_li, cwd, now_iso?)` sameinar hana og skrifar hana aftur.
- [Skipalínutækið](https://www.npmjs.com/package/@webc.site/cli) hefur verið stillt með afturkallum fyrir þýðingar og birtingu íhluta.
