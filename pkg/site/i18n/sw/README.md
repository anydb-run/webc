# Kikambi cha Ujenzi wa Tovuti

Huishisha usanifu wa tovuti, nyaraka za Markdown, maonyesho ya vipengele na rasilimali za umma ili kujenga tovuti tuli inayoweza kuwekwa mtandaoni, kisha ikitoa visiwa vya mwingiliano vinavyopakizwa kadiri inavyohitajika, vifurushi vya lugha, ramani ya tovuti na ikoni. Inaunga mkono hali tatu: `page`, `app` na `s3`.

Importa `init` kutoka `@webc.site/site` na uipe jiko la msingi la mradi. Kila `init(cwd)` huunda kazi tofauti. Baada ya kuita `setXxx` kadiri inavyohitajika, tekeleza `await job.build()`. Kwa chaguo-msingi, inasoma `site/site.nt` na hali ya ujenzi ni `page`. Njia zote za usanifu hurudisha kazi ya sasa, hivyo zinaweza kuitwa kwa mfuatano.

## Matumizi

Onyesho limetolewa kutoka [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Jenga toleo la kurasa tuli, bila kutekeleza tafsiri wala kuandika historia
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Njia za Kazi

### Ingizo na Hali za Ujenzi

- `init(cwd = process.cwd())` huunda kazi tofauti ya ujenzi.
- `setConf(path)` huainisha faili ya usanifu wa tovuti; ikiwa haijatolewa, inasoma `site/site.nt`.
- `setSiteDir(dir)` huainisha direktori ya tovuti; chaguo-msingi ni `site`.
- `setUiDir(dir)` huainisha direktori ya vipengele; ikiwa haijatolewa, hutumia `ui_dir` au `ui` iliyomo kwenye usanifu.
- `setFromLang(lang)` huainisha lugha ya chanzo; ikiwa haijatolewa, hutumia `from` au `zh` iliyomo kwenye usanifu.
- `setMode(mode)` huchagua `page`, `app` au `s3`; chaguo-msingi ni `page`.
- `setOut(dir)` huainisha direktori kuu ya toleo; ikiwa haijatolewa, hutumia `out` iliyomo kwenye usanifu. Toleo halisi huwekwa kwenye `<out>/<mode>`, na kwa `s3` huwekwa pia kwenye `www` iliyo ndani yake. Ujenzi hufuta direktori ya toleo ya hali ya sasa.
- `setCacheDir(dir)` huainisha direktori kuu ya hifadhidata; chaguo-msingi ni `.cache/webc-site`.
- `setExt(ext)` huweka kiendelezi cha njia ya ukurasa; chaguo-msingi ni mstari mtupu, na hali ya `app` haiweki kiendelezi kamwe.
- `setImportmap(enable = true)` hudhibiti iwapo ramani ya uingizaji iliyomo kwenye usanifu itatumika; iko wazi kwa chaguo-msingi.
- `setExtensionless(enable)` hudhibiti iwapo viendelezi vya rasilimali tuli vitafutwa; ikiwa haijatolewa, hutumia thamani iliyomo kwenye usanifu, na `s3` huzifuta kwa chaguo-msingi.
- `setTran(enable)` hudhibiti iwapo kuita-baadhi ya tafsiri itatekelezwa kabla ya ujenzi; ikiwa haijatolewa, hutumia `tran` iliyomo kwenye usanifu.
- `setWriteHistory(enable = true)` hudhibiti iwapo historia ya kurasa itaandikwa; ikiwa imezimwa, historia iliyopo tu husomwa.

### Rasilimali Tuli

- `setCdnOut(dir)` huweka direktori ya toleo la rasilimali.
- `setCdnPrefix(prefix)` huweka kiambishi cha anwani za rasilimali na huongeza mstari wa mabadiliko mwishoni ikiwa hakipo.
- `setSuffix(suffix)` huainisha kiendelezi cha pamoja; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` na `setBinSuffix` huzibatilisha kando kwa aina husika ya rasilimali.
- `setEmit(emit)` huweka utaratibu binafsi wa kuandika rasilimali. `emit(buf, kind, ext, hash)` hupokea maudhui ya rasilimali, nambari ya aina, kiendelezi na hashi ya maudhui, kisha hurudisha ufunguo wa rasilimali. Ikiwa haijatolewa, rasilimali huandikwa kwenye direktori ya rasilimali; hali ya `s3` pia huita `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` huweka idadi ya uandikaji wa rasilimali unaofanywa kwa wakati mmoja.

### Maonyesho ya Awali na Kuita-Baadhi

- `setPreview(enable)` huanzisha huduma ya ndani ya maonyesho ya awali baada ya ujenzi.
- `setHost(host)` na `setPort(port)` huainisha anwani na bandari ya kusikiliza kwa maonyesho ya awali; ikiwa haijatolewa, hutumia `preview.host` na `preview.port` vilivyo kwenye usanifu.
- `setTranslate(translate)` husajili utendaji wa tafsiri. Tafsiri inapowashwa, `translate(conf)` huitwa kabla ya ujenzi.
- `setPublish(publish)` husajili utendaji wa kuchapisha vipengele. Katika hali ya `page`, `publish(conf, cacheDir, version)` huitwa.

## Matokeo ya Ujenzi

`await job.build()` hurudisha muhtasari wa ujenzi huu:

- `mode`: hali ya sasa ya ujenzi.
- `out_dir` na `cdn_out_dir`: njia kamili za direktori kuu ya tovuti na direktori ya rasilimali tuli.
- `comp_li`: orodha ya majina ya vipengele vilivyoshiriki katika ujenzi.
- `lang_li`: orodha ya lugha zilizojengwa.
- `route_li`: orodha ya njia za toleo za kurasa, bila viambishi vya lugha.
- `lang_hash_li`: orodha ya hashi za rasilimali za kila lugha katika umbo la `[i18n_hash, data_hash]`.
- `pfx_li`: viambishi vya aina nne za rasilimali: `[asset, data, i18n, font]`.
- `font_math_key`: anwani ya fonti ya hisabati inayotumiwa kwenye kurasa zenye milinganyo; ni mstari mtupu ikiwa hakuna milinganyo.
- `emit_cnt` na `dedup_cnt`: idadi ya rasilimali zilizowekwa na zilizosafishwa kutoka marudio.
- `page_count`: idadi ya kurasa rasmi, bila kujumuisha nakala za lugha na kurasa za urejele.
- `any_math`: iwapo kuna kurasa zinazohitaji kupakia fonti ya hisabati.
- `favicon_generated`: iwapo ikoni ya tovuti ilizalishwa upya katika ujenzi huu.
- Maonyesho ya awali yanapowashwa, `url` na `server` huongezwa kwenye matokeo; tumia `server.stop()` kuzima huduma.

## Usanifu wa Tovuti

Usanifu wa chaguo-msingi hutolewa kutoka `site/site.nt`. Viwanja vya msingi ni:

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

- `url` ni anwani kuu ya tovuti, na `name` na `author` hutumiwa kwa metainfo za kurasa.
- `from`, `out`, `ui_dir` na `ext` hutoa thamani za chaguo-msingi za ujenzi, ambazo zinaweza kuzibatilishwa na njia za kazi.
- `pug`, `view`, `i18n`, `entry`, `history` na `public` ni mahali zilipo kwa kulinganisha na direktori ya tovuti au jiko la msingi la mradi.
- `doc_comp` huainisha vipengele vinavyotumiwa kwa nyaraka za Markdown; chaguo-msingi ni `Code`, `H1`, `Md` na `O`.
- `css` ni orodha ya majedwali ya mitindo ya jumla; hali ya `app` huiyapuuza.
- `math.font` ni hoja ya mitindo ya herufi inayopakishwa kwenye kurasa zenye fomula, huku `md` ikidhibiti viungo vya hati, mandhari na mawasiliano ya msingi ya picha pamoja na mtindo wa kufungua viungo vya nje kwenye dirisha jipya.
- `favicon` inadhibiti faili ya chanzo ya ikoni ya tovuti, rangi ya mandhari, nafasi ya tupu, jina na rangi ya mada, huku hali ya `app` isizalishi ikoni.
- `preview.host` na `preview.port` ni thamani za chaguo-msingi za huduma ya taifuni.
- `not_found.view` hufafanua muonekano wa ukurasa wa 404, ikikosea inahakiki kama `pug/404.pug` ipo.

### Mipangilio ya lengo na uwasilishaji

Sehemu za `page`, `app` na `s3` zinaingilia mipangilio ya hali zinazolingana, moduli ya JS inayoelekezwa na `publish` kwa chaguo-msingi inatoa kitu cha `{ page, app, s3 }`, ikichanganyishwa kwenye mipangilio ya lengo inayolingana.

- `prefix` huchungua kiingilio cha mawasiliano ya rasilimali zisizobadilika, `page` kwa chaguo-msingi ni `/a/`, `s3` lazima iwekwe kwenye mawasiliano ya chanzo tofauti na tovuti.
- `cdn_out` huchungua mandhari ya kutolea rasilimali zisizobadilika, `suffix` huchungua mshupavu wa rasilimali, `ext` huchungua kiwango cha njia ya ukurasa.
- `extensionless` inadhibiti kama mshupavu wa rasilimali utaondolwa au la.
- `importmap` huchungua ramani ya vikose vya nje. Jina na mawasiliano lazima yamalizwe kwa `/` au yote hayamalizwi kwa `/`. Hali ya `app` lazima ibunde vikose vyote kwa awali, haiwezi kubaki na ramani ya kuingiza.
- `s3.upload` hupokea ufunguo wa rasilimali, maudhui na aina ya MIME, kwa ajili ya kutuma rasilimali zisizobadilika. Ikikose, inandika tu kwenye mandhari ya ndani.

### Njia na Maelekezo

`nav` hufafanua vitu vya njia, kila kitu kinajumuisha `key`, `href` na `match` ya chaguo. `key` inalingana na ufunguo wa tafsiri, `href` ni njia ya kutolea ukurasa lengo, `match` hutumika kutambua kama kitu cha sasa kinapaswa kuonekana kwenye mwanga.

`route` hufafanua chanzo na kutolea ukurasa, vifungo vya kila kitu vifuatavyo:

- `src`: templeiti ya faili chanzo, inayoweza kutumia `{lang}`, `{name}` na `{path}`. Ikikose, inachukuliwa kama ukurasa una matokeo tu.
- `out`: templeiti ya njia ya matokeo, inaweza kutumia visanduku sawa na `src`.
- `view`: jina la muonekano wa kuchora, kwa chaguo-msingi `doc`.
- `ignore`: orodha ya majina ya faili au njia za uwiano zinazokatalizwa.
- `rss`: ikiwekwa kama `true`, inawezesha RSS ya chaguo-msingi, pia unaweza kuandika jina la chaneli.
- `back`: lengo la kurudi, linalojumuisha `out`, ufunguo wa tafsiri `label` na `mode` (`all` au `mob`).
- `href_base`, `dir_base`, `img_base`: zinavuta mawasiliano ya msingi ya viungo vya hati, mandhari na picha.
- `ext_blank`: inavuta kama viungo vya nje vitawashwa kwenye dirisha jipya au la.

Kurasa za Markdown yenye `publish: false` kwenye Frontmatter zitapunguzwa. Kurasa zinapakwa kwa mpangilio thabiti wa njia ya matokeo, matokeo ya namna moja yanabaki na chanzo cha kwanza kinachoendana tu.

## Faili za Umma

`public/` kwenye mandhari kuu ya mradi inalingana na njia kuu ya tovuti. Wakati wa maendeleo, faili zinatolewa moja kwa moja na Rsbuild, wakati wa kujenga `page` na `s3` zinanyookwa kwenye mandhari kuu ya tovuti. `app` ya nje haijumuishi faili hizi.

- Ikon ya tovuti kwa chaguo-msingi inachujwa kutoka `site/logo.svg`, unaweza kutumia `favicon.src` kuchungua njia ya uwiano na faili ya mipangilio ya tovuti. Wakati wa kujenga, faili ya chanzo inanyookwa kwa namna yake kama `public/favicon.svg`, pamoja na kutengeneza `favicon.ico`, PNG na orodha ya matumizi. Kivinjari kinachuja ikoni ya karatasi kutoka `/favicon.ico`.
- Seva ya maendeleo inasikiliza faili ya chanzo ya ikoni. Baada ya kuhifadhi, ikoni inatengenezwa tena kiotomatiki na kurasa inapokea arifa ya kufurahisha. Ikiwa SVG kwa sasa haiwezi kuchanganuriwa, ikoni ya toleo la mbele huandikishwa, baada ya kurekebishwa mabadiliko yanaendelea.
- Orodha ya matumizi inatoa ikoni ya wazi na ikoni inayoweza kufutwa kwa pikseli 192 na 512 kwa kipekee. Ikoni inayoweza kufutwa na ikoni ya kugusa ya Apple hutumia `favicon.bg` kama rangi ya mandhari. `favicon.pad` inamaanisha nafasi ya tupu ya upande mmoja kwenye uchoraji wa vitengo 64, kwa chaguo-msingi 12. Ikoni inayoweza kufutwa liachiwe angura 14, kughodhi kama pembe zote nne za mchoro wa mraba zipo ndani ya [enepo la salama la duara](https://www.w3.org/TR/appmanifest/#icon-masks).
- Wasilisha faili za chanzo za ikoni, mipangilio ya tovuti na faili za umma zinazolindwa kwa mikono. Ikoni na orodha ya matumizi zilizozalishwa kiotomatiki chini ya `public/` hazihitaji kuwasilishwa, majina ya faili yanaangaliwa kwenye `.gitignore` kwenye mandhari kuu ya mradi.
- Anza la kwanza litatengeneza `robots.txt` ikikosekana, kisha marekebisho ya mkono yanabaki. Ikiwa mtandao unabadilika, weka sawa mawasiliano ya ramani ya tovuti yaliyomo ndani.
- Unaweza kuweka faili ya uthibitisho wa mtandao kwenye `public/`. Ramani ya tovuti na RSS huundwa kulingana na njia, haihitaji mlinzi wa mkono.

## Vifaa vya Msaada

Wakati wa kuingiza kwa njia, vifaa vya msaada vya kujenga vifuatavyo vinafichuliwa:

- `confLoad(options)` ya `@webc.site/site/conf.js`: vigezo vinajumuisha `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, inarudisha mipangilio ya tovuti iliyopangwa.
- `@webc.site/site/dev.js` kwa chaguo-msingi inatoa kazi ya kuwasha seva ya maendeleo, vigezo vinajumuisha `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` ya `@webc.site/site/route.js`: inarudisha `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` ya `@webc.site/site/public.js` hanyooka faili za umma na kujenga Service Worker, `faviconWatch(conf, cache_dir, reload)` inasikiliza faili ya chanzo ya ikoni.
- `historyRead(csv_path)` ya `@webc.site/site/history.js` inachuja historia ya kurasa, `historySync(csv_path, item_li, cwd, now_iso?)` inachanganya na kuandika historia.
- [Chombo cha mstari wa amri](https://www.npmjs.com/package/@webc.site/cli) tayari limeandika kurudi za tafsiri na utoaji wa vipu.
