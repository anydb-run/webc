# @webc.site/cli

Zana ya mstari wa amri `webc`, inayohusika na kuzalisha miundo ya viungo, ukaguzi wa sasisho joto, kujenga viungo vya Web vinavyojitegemea kwa hatua mbili, kupakua na kusakinisha viungo bila npm, kutafsiri na kushikilia lugha nyingi, na kujenga tovuti za maonyesho za kimiminika.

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

Endesha `webc add api` ili kusakinisha usanidi chaguo-msingi wa maombi ya tovuti, msimbo wa uthibitishaji na kidirisha cha kuingia. Kila moduli inayoshiriki katika uanzishaji huhifadhi `default.js` yake yenyewe; baada ya kufanya marekebisho ya ndani, kusakinisha tena kutahifadhi marekebisho hayo. Kutumia `--force` kutafuta marekebisho ya ndani. Kwa maelezo zaidi, tazama [Uanzishaji wa Tovuti Nzima](https://webc.site/zh/ui/api).

Jenga kipengele huru kwa hatua mbili, kisha kipakie kwenye saraka lengwa.

```sh
# Hatua ya kwanza: Tafsiri ui/ kuwa kipengele kinachoweza kupakuliwa, chenye njia za kulinganisha na hakina utegemezi wa npm (dist/dl)
webc dl

# Hatua ya pili: Kutoka dist/dl, jenga bidhaa zilizobanwa zinazoweza kutumika kwa CDN/npm na kuingizwa kupitia URL mtandaoni (dist/pub)
webc pub

# Pakia Copy na vipengele vyake vinavyotegemewa kutoka CDN ya kawaida ya npm hadi src/ui (bila kubadilisha package.json)
webc add Copy

# Pakia lugha maalumu tu kulingana na mahitaji, na ubadilishe chanzo au direktori ya matokeo
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Zalisha muundo wa kiungo kinachotumia vitendaji pekee ndani ya direktori iliyotajwa ya kiungo, huku ukikumbuka kuunda `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` na `demo/i18n/<from>/_.nt`.

- `<name>`: Kigezo cha nafasi cha lazima, jina la kipengele
- `--ui-dir`: Direktori kuu ya maktaba ya vipengele, chaguo-msingi ni `ui`
- `--from`: Msimbo wa lugha ya chanzo, chaguo-msingi ni `zh`

### `dev [comp]`

Aanzisha ukaguzi uliyejitenga wa kiungo kimoja au seva ya maendeleo ya tovuti ya maonyesho.

- `[comp]`: jina la kipengele chaguo, likipunguzwa hudhinisha huduma ya kuonyesha tovuti nzima
- `--ui-dir`: Direktori mkuu wa maktaba ya vipengele, chaguo-msingi `ui`
- `--site-dir`: Direktori ya msimbo chanzo wa tovuti ya onyesho, chaguo-msingi `site`
- `--conf, -c`: Njia ya faili ya usanifu wa tovuti; chaguo-msingi ni kusoma `<site-dir>/site.nt`
- `--from`：msimbo wa lugha ya chanzo, chaguo-msingi `zh`
- `--ext`: Badilisha kiendelezi cha njia za tovuti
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

### `add <comp..>`

Kutoka bidhaa ya `dl` ya hatua ya kwanza, pakuza vipande vya npm sifuri na utegemezi wake hadi kwenye saraka lengwa bila kubadilisha `package.json` ya mwenyeji, na ushikilie `cache.csv` kwenye saraka ya toleo ili kulinda faili zilizobadilishwa mikono hapa (ikiwa mabadiliko ya hapa yanagunduliwa, zitaachwa chini ya chaguo-msingi bila kuzichukua nafasi).

- `<comp..>`：Hujahitaji kama parameta ya nafasi, inasaidia jina la kijenzi (`Copy`), jina lililowekewa kikoa (`@scope/pkg@ver/Comp`) au URL ya mtandaoni
- `--from, --src`: Chanzo cha kiungo; kinakubali jina la kifurushi cha npm, direktori ya ndani au anwani ya HTTP ya mbali; chaguo-msingi ni `@webc.site/ui`
- -o, --out: Direktori ya kuandikia malengo, chaguo-msingi `src/ui`
- `--lang`：Kutaja orodha ya misimbo ya lugha za kupakuliwa (lugha ya asili hudumishwa daima kama chaguo la kushikilia; iwapo haikutajwi, lugha zote zinazopatikana hupakuliwa)
- `--force`: Hukandamiza kuziboa faili zilizobadilishwa kwa mkono kwenye kifaa, thamani chaguo-msingi ni `false`

Vipengele vinavyotumia lugha nyingi hutegemea uingizaji wa jamaa wa `$i18n/_.js`. `webc dl` hutafsiri kiingilio cha kipengele, moduli za JS za usaidizi zinazorejelewa na kiingilio, na makro ya `$i18n` iliyo katika `default.js`. `webc add` husakinisha moduli hiyo kiotomatiki; unapoisakinisha peke yake, tumia `webc add '$i18n'`; baada ya kuchapishwa kwenye CDN, inalingana na `$i18n.js`.

### `site [mode]`

Tumia `webc site app`, `webc site page` au `webc site s3` kuchagua hali ya ujenzi. Ikiwa hali haitajwi, `page` hujengwa. Ndani ya hazina, unaweza kutumia `bun site` badala ya `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` inafaa kwa WebView ya simu. Kiingilio hutumia njia ya aina ya `#/zh/doc/dev`. Data za ukurasa, maonyesho, maneno na vitegemezi vya msimbo hupakiwa ndani ya JS moja. Mitindo hujumuishwa ndani ya kifurushi, na hutumia herufi za mfumo. Violesho vya biashara bado hutolewa na programu.
- `page` hupeleka `page/` yote kwenye saraka kuu ya tovuti. Kila njia hutoa `index.html` ndani ya saraka yake kwa chaguo-msingi; ukitembelea `/zh/doc/dev` unaweza kusoma hati iliyotayarishwa awali. Kuruka ndani ya tovuti hupakia JSON inapohitajika. Huhifadhi 404, RSS, ramani ya tovuti, aikoni na kifurushi cha vipengele cha `/c/`.
- `s3` kwanza hupakia vitu vilivyo chini ya `assets/` kwenye kikoa huru cha rasilimali kwa kufuata Content-Type iliyowekwa katika `mime.json`, kisha huchapisha `www/`. Kikoa cha rasilimali kinapaswa kuruhusu tovuti kuu kusoma kwa njia ya mtandao tofauti, na wigo wa Cookie za tovuti kuu unapaswa kuondoa kikoa cha rasilimali. Faili za HTML na SEO hubaki kwenye tovuti kuu.

Andika mipangilio ya uchapishaji katika `site/site.nt`; unapobadilisha hali, pitisha jina la hali pekee.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` ni saraka kuu ya matokeo inayotumiwa na hali zote tatu. `ui_dir` hubainisha saraka ya maktaba ya vipengele, na `from` hubainisha lugha chanzi.
- `page.prefix` hubainisha njia ya rasilimali, chaguo-msingi ni `/a/`. Ikibadilishwa kuwa `/static/`, rasilimali pia zitaandikwa katika `page/static/`.
- Jaza `s3.prefix` na kikoa huru cha rasilimali na njia. Tafadhali badilisha kikoa cha mfano kabla ya kuchapisha. Kuweka `s3.extensionless` kuwa `false` huhifadhi viishilio asili vya aina mbalimbali za faili.
- Hali zote mbili za ukurasa zinaweza kuweka `ext: .html` ili kuhifadhi kiishilio cha ukurasa, na kuweka `cdn_out` kubainisha saraka tofauti ya matokeo ya rasilimali. Saraka ya matokeo hutafsiriwa kwa kulinganisha na saraka ya kazi, na husafishwa wakati wa ujenzi, kwa hiyo tumia saraka maalumu.
- Kuweka `tran: true` kwenye ngazi ya juu huwezesha tafsiri ya nyongeza kabla ya kujenga, imezimwa kwa chaguo-msingi.

`publish` huelekeza kwenye faili la usanidi la JS lililo kwenye folda moja na `site.nt`, hupakiwa wakati wa kujenga. Mfano hapa chini hufanya Page ifunge vitegemezi, na S3 ipakie toleo maalum la `icode` kutoka jsDelivr. Ikiwa Page pia inatumia ramani hiyo hiyo, ongeza `page: { importmap }` kwenye kitu kinachotolewa.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Funguo za `importmap` zinaweza kulinganisha moduli kwa usahihi, au kutumia kiambishi cha pakiti kinachoishia na `/` kulinganisha njia ndogo. Thamani ya ramani ya kiambishi pia lazima iishie na `/`. Ukiacha ramani, hutumika ufungashaji wa vitegemezi vya ndani. App hufunga vitegemezi kila wakati.
- Kwa chaguo-msingi huandikwa kwenye diski tu. Ili kupakia wakati wa kujenga, ongeza `async upload(key, buf, mime)` kwenye `s3` ya usanidi wa JS. Andika `buf` kama ilivyo kwenye kitu kinacholingana na `prefix + key`, na weka Content-Type kuwa `mime`. Kijengaji husubiri upakiaji ukamilike, na upakiaji ukishindikana unapaswa kurusha hitilafu. Thamani ya kurudishwa haishiriki katika uundaji wa jina.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, kwa chaguo-msingi `comp` ni tupu, `port` ni `3000`, `host` ni `127.0.0.1`. Hurudisha `{ web, url }`, hali ya tovuti kamili pia inajumuisha `conf` iliyosanifishwa.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, kwa chaguo-msingi hutoa `dist/dl`, hurudisha `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, kwa chaguo-msingi husoma `dist/dl` na hutoa `dist/pub`, jina la pakiti ni `@webc.site/ui`, hurudisha `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, chanzo cha wazi ni `@webc.site/ui`, pato ni `src/ui`. `fetchFn` inaweza kubadilisha ombi la mtandao, `cdn_li` hubainisha orodha ya mahostu ya CDN. Inarudisha `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, kwa wazi huchungulia `['ui']`, hali `prod`, pato `dist/i18n`, inarudisha `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Ikiwa `clear` ni kweli, inarudisha `{ cleared }`, vinginevyo inarudisha matokeo ya utafsiri wa SDK. `on_progress(ev)` hupokea matukio ya maendeleo; vigezo vya tukio ni `kind`, `done`, `total`, `hit`, `fail`, `out` na `msg`. Moduli pia inatoa `progressRender(plain, out)`, inarudisha kifungu cha kurudi cha kuonyesha maendeleo.
- `cmd/site.js`: `site(cwd)` inarudisha kazi ya ujenzi wa tovuli yenye kifungu cha kurudi cha utafsiri kinachowekwa na kifungu cha kurudi cha utolewaji wa vipengele; inaweza kuendelea kuwekwa kwa mnyororo kisha kuita `build()`.

Thamani za wazi za chaguo zimekusanywa katika `@webc.site/cli/const.js`, zikiwemo `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` na `DEFAULT_RETRY`.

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
