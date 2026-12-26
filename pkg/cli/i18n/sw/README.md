# @webc.site/cli

`webc` ni chombo cha mstari wa amri kinachoshughulikia utengenezaji wa mabango ya vifurushi, uchunguzi wa sasisho ya joto, ujenzi wa vifurushi vya Web vya kipekee katika hatua mbili, usawazishaji wa vifurushi unaotegemea Git na vifungo vya njia za kufuatilia, utumizaji wa tafsiri za lugia nyingi, na ujenzi wa tovuti za kimwili za onyesho.

Kila amri ndogo pia hutolewa kama moduli kwa mujibu wa njia, na inaweza kuitwa kimaprogramu katika skripti za Node au Bun.

## Sakinisha

Sakinisha zana ya mstari wa amri ya jumla (huhitaji kwanza kusakinisha [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Tumia

Unda na kuangalia kipengele kimoja au tovuti nzima ya maonyesho:

```sh
# Zalisha kiungo, mitindo, viambato vya maneno na kiolesura cha maonyesho chini ya ui/Alert
webc new Alert

# Zindua seva ya maendeleo ya tovuti nzima ya maonyesho
webc dev

# Zindua seva ya uchunguzi wa kipengele kimoja
webc dev Copy
```

Jenga vifurushi vya kipekee katika hatua mbili, au usawazishe vifurushi vya vifungo kutoka hifadhi ya `webc` iliyo katika directory ya mzazi.

```sh
# Hatua ya kwanza: Tafsiri ui/ kuwa kipengele kinachoweza kupakuliwa, chenye njia za kulinganisha na hakina utegemezi wa npm (dist/dl)
webc dl

# Hatua ya pili: Kutoka dist/dl, jenga bidhaa zilizobanwa zinazoweza kutumika kwa CDN/npm na kuingizwa kupitia URL mtandaoni (dist/pub)
webc pub

# Clone au sasisha ../webc katika directory ya mzazi, gangilia michanganyiko ya mradi na ufunge vifurushi pamoja na vitovu vyao vya kueneza kwenye ext/webc
webc add

# Funga vifurushi maalum kwa vifungo vya njia za kufuatilia, au ruka git pull na tume tena hifadhi ya ndani
webc add Copy --no-pull
```

Tafsiri na kujenga tovuti ya maonyesho au kifurushi cha lugha:

```sh
# Thibitisha sintaksisi ya .nt na utekeleze utafsiri wa ongezeko kwa kutumia @i18n.site/sdk
webc tran

# Taaridi kifurushi cha lugha tu hadi dist/i18n
webc i18n

# Jenga tovuti ya maonyesho inayojitegemea (huku ikisawazisha na kutoa kifurushi cha viungo cha mtandaoni /c/ pamoja na vifurushi vya lugha vya maonyesho vinavyopakuliwa kwa utelezi kulingana na kila kiungo); huduma ya kuangalia ndani ya kompyuta inaweza kuanzishwa
webc site --preview
```

## Vigezo vya mstari wa amri

### `new <name>`

Hurufu ya kwanza huamua aina ya scaffold. Directory zilizopo hazibadilishwi.

- `webc new motionCurve` inatumia jina la camelCase, na kuzaa kitufe cha script safi `_.js` na `i18n/<from>/README.md` ambayo chapisho lake limeachwa baadaye.
- `webc new Alert` inatumia jina la PascalCase, na kuzaa kitufe cha component, mtindo, hati ya maelezo, kielelezo cha component, na onyesho la kipekee.

- `<name>`: Kigezo cha nafasi cha lazima, jina la kipengele
- `--ui-dir`: Direktori kuu ya maktaba ya vipengele, chaguo-msingi ni `ui`
- `--from`: Msimbo wa lugha ya chanzo, chaguo-msingi ni `zh`
- `--cat`: Jina la aina linaloandikwa kwenye `site/compGroup.js` (kameza ndogo kwa chaguo-msingi inakwenda kwenye `cat_js`)

### `check`

Kutimiza kwa pamoja ukaguzi wa vipimo vya mtindo, kinga ya kanuni thabiti za hifadhi ya mnata, uthibitisho wa kiunganishi cha laini cha `ext/webc` (ikiwepo, ukaguzi ni kulingana na saru ya baba `../webc/ui`), na `knip`. Ikiwa kuna hitilafu, inaima kwa hali isiyofiki sifuri.

### `dev [comp]`

Aanzisha ukaguzi uliyejitenga wa kiungo kimoja au seva ya maendeleo ya tovuti ya maonyesho.

- `[comp]`: jina la kipengele chaguo, likipunguzwa hudhinisha huduma ya kuonyesha tovuti nzima
- `--ui-dir`: Direktori mkuu wa maktaba ya vipengele, chaguo-msingi `ui`
- `--site-dir`: Direktori ya msimbo chanzo wa tovuti ya onyesho, chaguo-msingi `site`
- `--conf, -c`: Njia ya faili ya usanifu wa tovuti; chaguo-msingi ni kusoma `<site-dir>/site.nt`
- `--from`：msimbo wa lugha ya chanzo, chaguo-msingi `zh`
- `--port`: Bandari ya uchunguzi wa Web, chaguo-msingi ni `3000`
- `--host`：Anzisha anwani ya host inayosikiliza, chaguo-msingi ni `127.0.0.1`

### `dl`

Hatua ya kwanza ya ujenzi: Kotea direktori ya vipengele kuwa direktori huru ya ESM inayoweza kusomwa, isiyo na utegemezi wowote wa npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, muda wa uendeshaji unaoshiriki `_/` na `manifest.json`).

- `--ui-dir`: Jalada kuu ya maktaba ya vipengele, chaguo-msingi `ui`
- `--from`：msimbo wa lugha ya chanzo, chaguo-msingi `zh`
- `--out`: Direktori ya toleo, chaguo-msingi `dist/dl`
- `--tran`：Kabla ya kujenga, kwanza izindua `tran` ili kufanya tafsiri ya ongezeko, thamani ya kawaida ni `false`

### `pub`

Ujenzi wa hatua ya pili：Soma tu saraka ya matokeo ya `dl`, tengeneza kifurushi cha toleo chenye tabaka mbili ambacho saraka yake mzizi ina `<Comp>.js` iliyobanwa (CSS iliyojumuishwa ndani, `svg/<hash>.js` zilizogawanywa bila marudio, saraka ya kijenzi kimoja `i18n/<Comp>/<lang>.js`) pamoja na saraka ndogo ya `dl/`.

- `--dl`：Saraka ya matokeo ya ujenzi wa hatua ya kwanza, chaguo-msingi ni `dist/dl`
- `--out`：Saraka ya pato ya kifurushi cha toleo, chaguo-msingi ni `dist/pub`
- `--name`：Jina la kifurushi la `package.json` inayozalishwa, chaguo-msingi ni `@webc.site/ui`
- `--ver`：Kutaja toleo la kifurushi; likipitwa, inasoma `package.json` katika direktori ya sasa ya kazi, kisha hurudi kwenye `0.1.0`

### `add [comp..]`

Katika directory ya mzazi ya mradi wa mwenyewe, clone au fast-forward pull ya hifadhi ya `webc` (default `../webc`) hufanywa kiotomatiki, kisha baada ya kugangilia chanzo cha mradi na mandhari za ndani zilizowashwa na `site.nt`, vifurushi vinavyohitajika na vitovu vyao vya kueneza hufungwa kwa njia za kufuatilia kwenye `ext/webc`. Ikiwa eneo la kazi lina mabadilisho yasiyoelekezwa au hali iko nje ya mtandao, nakala ya ndani inabaki na usawazishaji wa vifungo unaendelea.

- `[comp..]`: thamani ya nafasi ya chaguo; inapokosekana michanganyiko ya mradi huchunguzwa kiotomatiki, inapotajwa vifungo hufanywa kwa vifurushi vilivyotajwa na vitovu vyao vya kueneza
- `--ext, --out`: directory ya vifurushi vya nje ya lengo, default `ext/webc`
- `--from`: taja directory ya `ui` ya ndani moja kwa moja, ruka `git clone` na `git pull`
- `--repo`: anwani ya hifadhi ya Git inayotumika wakati wa clone `webc`, default `https://atomgit.com/anydb/webc.git`
- `--site-dir`: inayotumika kugangilia mipangilio ya tovuti na directory ya mwanzo kwa mandhari za ndani zilizowashwa, default `site`
- `--pull` / `--no-pull`: ikiwa `git pull` itafanywa wakati hifadhi ya `webc` tayari ipo katika directory ya mzazi, default `true`
- `--list`: orodesha vifurushi vilivyofungwa na hali zao
- `--check`: angalia vifungo visivyo na lengo, makosa, au makutano; ikifanyika kosa, onyesha hali isiyo sifuri
- `--prune`: saffua vifungo ambavyo siwezi tena kushikiliwa na chanzo cha mradi au vitovu vya kueneza

Vifurushi vinavyotumia lugia nyingi hategemea `$i18n/_.js` kwa njia ya relative import. `webc dl` haitumiza eneo la vifurushi, moduli za JS za msaada zilizoreferenced na eneo, na makro ya `$i18n` kwenye `default.js`. `webc add` hufungua moduli hii na vitovu vyake vya kueneza kiotomatiki; kufungua peke yake tumia `webc add '$i18n'`, baada ya kupakwa kwenye CDN inalingana na `$i18n.js`.

### `site [mode]`

Tumia `webc site app`, `webc site page` au `webc site s3` kuchagua hali ya ujenzi. Ikiwa hali haitajwi, `page` hujengwa. Ndani ya hazina, unaweza kutumia `bun site` badala ya `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` inafaa kwa WebView ya simu. Kiingilio hutumia njia ya aina ya `#/zh/doc/dev`. Data za ukurasa, maonyesho, maneno na vitegemezi vya msimbo hupakiwa ndani ya JS moja. Mitindo hujumuishwa ndani ya kifurushi, na hutumia herufi za mfumo. Violesho vya biashara bado hutolewa na programu.
- `page` inasambaza `page/` yote kwenye msingi wa tovuti. Seva lazima iweke `/zh/doc/dev` kuelekea `/zh/doc/dev.html`. Viungo vya ndani ya tovuti huvuta JSON kama inavyohitajika. Kohoa 404, RSS, ramani ya tovuti, alama na vipakiti vya vipengele vya `/c/`.
- `s3` huundwa kwenye kumbukumbu pekee. Domaini ya rasilimali hutoa rasilimali za hash na maudhui ya `<hash>.md`, huku tovuti kuu ikitoa kurasa, taulifaa, na ramani ya tovuti. Domaini ya rasilimali lazima iruhusue tovuti kuu kusoma kwa njia ya cross-origin. Ukurasa wa nyumbani hutumia `index.html`, na kurasa nyingine hutumia vitufe vya vitu kama `zh`, `zh/doc/dev` moja kwa moja. Unguja za zamani `/zh/` zimehamishwa kwa 301 kwenda `/zh`, huku vigezo vya swali vikibaki.

Mitindo miwili ya mtandaoni hutolea [llms.txt](https://llmstxt.org/) na `sitemap.xml` kwenye directory ya msingi ya tovuti. Modelu huchagua lugha kutoka `/llms.txt`, kisha hutafuta maudhui ya Markdown yanayolingana kwenye `/zh/llms.txt`. Injini ya utafutaji inahitaji tu kutuma `/sitemap.xml`, ambayo inataja vipungu vya gzip vya kila lugha. Anwani ya maudhui ya `page` ni kama `/zh/doc/dev.md`, anwani ya maudhui ya `s3` inatengenezwa na `s3.prefix` na jina la faili. Hakikisha kuwa maudhui yanaweza kujifunuliwa kwa umma.

Andika mipangilio ya kushirikisha kwenye `site/site.nt`, ambapo `url` hutumika kutengeneza maeneo rasmi na viungo kamili kwenye orodha.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` inasawazisha msingi wa matokeo ya `page` na `app`. `from` inasawazisha lugha ya chanzo inayotumika wakati wa kutambua kurasa na kutafsiri.
- `lang.default` ni lugha inayotumika wakati lugha ya mgeni haikikamilikana, chaguo-msingi ni `en`, na lazima iwe lugha inayolengezewa na tovuti; `lang.order` huamua mpangilio wa kipaumbele wa menyu ya lugha.
- Tafsiri ya kurasa zilizochapishwa zinakosekana, ziko tupu au zimeandikwa kama taswiri, ujenzi hufuta orodha yote ya vichocho vilivyokosekana mara moja na kudumisha directory ya kushirikisha ya mwisho.
- `page.prefix` hubainisha njia ya rasilimali, chaguo-msingi ni `/a/`. Ikibadilishwa kuwa `/static/`, rasilimali pia zitaandikwa katika `page/static/`.
- Jaza `s3.prefix` na kikoa huru cha rasilimali na njia. Tafadhali badilisha kikoa cha mfano kabla ya kuchapisha. Kuweka `s3.extensionless` kuwa `false` huhifadhi viishilio asili vya aina mbalimbali za faili.
- `page` inaweza kuweka `cdn_out` ili kusawazisha mfumo tofauti wa matokeo ya rasilimali. Mfumo wa matokeo unafafanuliwa kulingana na mfumo wa kazi, unasafishwa wakati wa kujenga, tafadhali tumia mfumo wa kibinafsi.
- Kuweka `tran: true` katika kiwango cha juu husababisha tafsiri ya hatua kutekelezwa kabla ya kujenga mahali. Hali ya S3 inasoma tu tafsiri zilizopo.

`publish.js` na `site.nt` ziko kwenye safu ileile na hupaishwa wakati wa ujianzio. Mfano ulio chini hufanya Page kufunga tegemezi, na kufanya S3 kupaisha toleo lilotajwa la `lang` kutoka jsDelivr. Ikiwa Page pia hutumia ramani ileile, ongeza `page: { importmap }` kwenye kifaa cha kutoa.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Funguo za `importmap` zinaweza kulinganisha moduli kwa usahihi, au kutumia kiambishi cha pakiti kinachoishia na `/` kulinganisha njia ndogo. Thamani ya ramani ya kiambishi pia lazima iishie na `/`. Ukiacha ramani, hutumika ufungashaji wa vitegemezi vya ndani. App hufunga vitegemezi kila wakati.
- Weka `s3.publish(assets, pages)` kwenye `publish.js`. Mjenishaji hujumlisha orodha kamili kwenye kumbukumbu, anasubiri mkupuo wa uwasilishaji kumalizi. Kundi mbili za vitu zinatumia njia kama vigeuzi, na `[Buffer, aina ya MIME]` kama thamani. Ikiwa hakuna mkupuo uliobekwa, hufanya ujenzi tu.
- S3 inatengeneza na kusha HTML kwa lugha. Kurasa huchaji muundo, ramani ya kuingiza na skripti za biashara kupitia `/B.js` iliyo imara. Viungo vya lugha nyingi vinawekwa kwenye ramani ya tovuti.
- Wakati wa kutuma, weka `Content-Type` kulingana na aina ya kinachotumwa. Chukua rasilimali zenye hashi kwanza. Mara ya kwanza ya kuunganisha, andika `B.js` kwanza, kisha andika kurasa za kawaida na ukurasa wa mbele. Katika matumizi ya baadaye, badilisha `B.js` baada ya ukurasa wa mbele. Weka `Cache-Control: no-store` kwa `/B.js`, na uwekeze CDN na mtumishi wa huduma kushindua kumbukumbu.
- `webc site s3 --preview` hutoa kurasa na rasilimali za kimwanga moja kwa moja kutoka kwenye kumbukumbu, ikikima mkupuo wa uwasilishaji. Isipokuwa njia ya mzizi, maelezo yenye mchemri mwisho huingiliza 301 kwenda maelezo yasiyo na mchemri mwisho, na kuhifadhi vigezo vya utafutaji.
- Majina ya rasilimali hutokana na hash ya maudhui ya mwisho. Kijengaji hushughulikia faili zilizorejelewa kwanza, kisha huandika upya marejeleo na kukokotoa hash ya faili za ngazi ya juu. Wakati vipande vinapounda mzunguko, ujenzi hushindikana na huorodhesha mnyororo wa marejeleo.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` au `-c` hubainisha faili la usanidi wa tovuti, kwa chaguo-msingi husoma `site/site.nt`.
- `--preview` huanzisha huduma ya onyesho la awali baada ya kujenga, anwani ya kusikiliza huamuliwa na `preview.host` na `preview.port`.

### `i18n`

Changanua vigezo vyote vya viungo ndani ya direktori, kisha tafsiri na kutoa kifurushi cha lugha cha hali ya maendeleo kilichogawanywa kwa moduli za viungo au kifurushi cha lugha cha uzalishaji kilichokusanywa kwa hashi ya maudhui.

- `--dir`: Orodha ya direktori za kuchanganua, chaguo-msingi `['ui']`
- `--from`: Msimbo wa lugha ya chanzo ya kurudi nyuma, chaguo-msingi `zh`
- `--mode`: Hali ya utafsiri, inakubali `prod` na `dev`, chaguo-msingi `prod`
- `--suffix`: Kiambatisho cha jina la faili ya kifurushi cha uzalishaji; ukiweka mfu, toleo litakuwa jina la hashi tu, chaguo-msingi `.js`
- `--out`: Direktori ya toleo la ndani, chaguo-msingi `dist/i18n`
- `--s3`: Pakia kifurushi cha lugha cha uzalishaji kwenye uhifadhi wa vitu na kuandika kiungo kilichorudishwa katika `lang_map`, chaguo-msingi `false`
- `--tran`: Kabla ya utafsiri, kwanza ita `tran` kutafsiri vigezo, chaguo-msingi `false`
- `--include-demo`: Ikiwa vigezo vilivyo ndani ya direktori ya `demo` vinapaswa kujumuishwa, chaguo-msingi `false`

### `tran`

Kwanza tumia [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) kuthibitisha muundo wa sintaksisi ya safu moja ya `.nt` na vigezo vya interpolation, kisha ita [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) kutafsiri vigezo na nyaraka.

- `--dir`: Orodha ya direktori za kutafsiri; ikiwa ni mfu na `i18n.nt` ipo, itatekelezwe kwa mujibu wa kanuni za faili ya usanifu
- `-c, --conf`: Eleza njia ya faili ya usanifu wa kazi
- `--from`: Msimbo wa lugha ya chanzo, chaguo-msingi `zh`
- `-t, --to`: Eleza orodha ya misimbo ya lugha za lengo; linakubali kutenganisha kwa koma au kurudia parameta
- `--api-conf`: Njia ya faili ya usanifu wa kiungo cha modeli (chaguo-msingi ni kusoma `I18N_API_CONF` au direktori ya usanifu wa mfumo `i18n.site/api.nt`)
- `-j, --jobs`: Kikomo cha jumla cha utafsiri wa sambamba
- `--theirs`: Ikiwa kuna alama za mgongano wa Git, kipaumbele kipewe upande wa kuunganisha, chaguo-msingi `false`
- `--purge`: Futa akiba ya tafsiri za direktori ya lengo na kutoka bila kuomba kwenye kiungo cha tafsiri, chaguo-msingi `false`
- `--check`: Kabla ya tafsiri, tekeleza ukaguzi wa muundo wa `.nt`; unaweza kutumia `--no-check` kupita, chaguo-msingi `true`
- `--plain`: Kulazimisha kuonyesha maendeleo ya tafsiri kwa kila mstari; chaguo-msingi ni kufifisha bari ya maendeleo kiotomatiki kwenye terminal, chaguo-msingi `false`
- `--quiet`: Zima uonyeshaji wa maendeleo ya tafsiri kwa wakati halisi, chaguo-msingi `false`
- `--retry`：Idadi ya mizunguko ya kujaribu tena kwa uandishi upya inapotokea faili baadhi kulipotea, kwa chaguo-msingi `3`

## Kiolesura cha programu

Moduli za amri ndogo ziko katika `@webc.site/cli/cmd/`, kitendakazi kinachotolewa kwa chaguo-msingi hupokea kitu cha chaguo au hoja kwa nafasi, majina ya hoja ni aina ya nyoka ya chaguo husika la mstari wa amri.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, huzalisha folda ya kipengele na hurudisha njia yake kamili.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, `comp` ya chaguo-msingi ni tupu, `port` ni `3000`, `host` ni `127.0.0.1`. Inarudisha `{ web, url }`, hali ya tovuti nzima pia hujumuisha `conf` iliyopaswa.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, kwa chaguo-msingi hutoa `dist/dl`, hurudisha `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, kwa chaguo-msingi husoma `dist/dl` na hutoa `dist/pub`, jina la pakiti ni `@webc.site/ui`, hurudisha `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, clone au pull hifadhi ya `webc` katika directory ya mzazi na ufunge vifurushi pamoja na vitovu vyao vya kueneza kwa njia za kufuatilia, inarudisha `{ created, skipped, repo, action }`; pamoja na kutoa `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` na vigezo vya hali `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, kwa wazi huchungulia `['ui']`, hali `prod`, pato `dist/i18n`, inarudisha `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Ikiwa `clear` ni kweli, inarudisha `{ cleared }`, vinginevyo inarudisha matokeo ya utafsiri wa SDK. `on_progress(ev)` hupokea matukio ya maendeleo; vigezo vya tukio ni `kind`, `done`, `total`, `hit`, `fail`, `out` na `msg`. Moduli pia inatoa `progressRender(plain, out)`, inarudisha kifungu cha kurudi cha kuonyesha maendeleo.
- `cmd/site.js`: `site(cwd)` inarudisha kazi ya ujenzi wa tovuli yenye kifungu cha kurudi cha utafsiri kinachowekwa na kifungu cha kurudi cha utolewaji wa vipengele; inaweza kuendelea kuwekwa kwa mnyororo kisha kuita `build()`.

Thamani chache za default zimekusanywa kwenye `@webc.site/cli/const.js`, zikiwa na `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` na `DEFAULT_RETRY`.

## Faili ya usanifu

### Usanifu wa kazi ya tafsiri `i18n.nt`

Unapotekeleza `webc tran` bila kuweka `--dir`, itatafuta `i18n.nt` katika direktori ya kazi:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Njia ya direktori ya `i18n` ya kuchanganua au kiolezo cha kiolezo
- `from`: Msimbo wa lugha ya chanzo
- `to`: Orodha ya misimbo ya lugha za lengo; ikiwa haijatolewa, itatafsiri hadi lugha zote zinazoungwa mkono

Usanifu wa kiungo cha modeli `api.nt`, orodha ya istilahi `i18n.term.nt` na utaratibu wa akiba ya tafsiri hutendewa kwa pamoja na [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Vihisisho vya mazingira vya kupakia kwenye uhifadhi wa vitu

Wakati wa kutekeleza `webc i18n --s3`, kwa kutumia [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), kifurushi cha lugha hupakuliwa kulingana na hashi ya maudhui; `--suffix` hutumika kuamua kama kuandika vitu vyenye kifupi cha faili au vitu visivyo na kifupi.
