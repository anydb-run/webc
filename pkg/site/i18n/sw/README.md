# Kikambi cha Ujenzi wa Tovuti

Jenga hati za Markdown na onyesho la vifaa kuwa tovuti tuliyo ya lugha nyingi au programu za nje ya mtandao. Tovuti za mtandaoni hutoa kurasa zilizoundwa mapema, vifaa vya mwingiliano vinavyoingizwa kwa mahitaji, kambi za hati zinazoweza kusomwa na modeli, na ramani za tovuli zilizopindwa.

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
- `setUiDir(dir)` husawisha kumbukamba ya vifaa, chaguo-msingi ni `ui`.
- `setFromLang(lang)` huainisha lugha ya chanzo; ikiwa haijatolewa, hutumia `from` au `zh` iliyomo kwenye usanifu.
- `setMode(mode)` huchagua `page`, `app` au `s3`; chaguo-msingi ni `page`.
- `setOut(dir)` huweka direktiti mguu ya matokeo ya `page` na `app`. Wakati wa ujenzi, data huandikwa kwenye direktiti ya muda ya kiwango sawa, na `<out>/<mode>` hubadilishwa tu baada ya kurasa, rasilimali na vifurushi vya vipengele kumalizwa. Direktiti huru za rasilimali zabadilishwa pamoja; ikiwa ubadilishaji haufanikiwi, rudishwa nyuma. Hali ya S3 haiundii wala haisafi direktiti ya matokeo.
- `setCacheDir(dir)` huainisha direktori kuu ya hifadhidata; chaguo-msingi ni `.cache/webc-site`.
- `setImportmap(enable = true)` hudhibiti iwapo ramani ya uingizaji iliyomo kwenye usanifu itatumika; iko wazi kwa chaguo-msingi.
- `setExtensionless(enable)` hudhibiti iwapo viendelezi vya rasilimali tuli vitafutwa; ikiwa haijatolewa, hutumia thamani iliyomo kwenye usanifu, na `s3` huzifuta kwa chaguo-msingi.
- `setTran(enable)` hudhibiti kama kiambishi cha tafsiri kinaitwa kabla ya ujenzi. Mtindo wa S3 kwa chache unaruka tafsiri; mitindo mengine unasoma `tran` katika mipangilio.
- `setWriteHistory(enable = true)` hudhibiti kama historia ya kurasa inandikwa. Mtindo wa S3 daima unasoma historia tu.

### Rasilimali Tuli

- `setCdnOut(dir)` huweka sanifu ya chato ya rasilimali za ujenzi mahali.
- `setCdnPrefix(prefix)` huweka kiambishi cha anwani za rasilimali na huongeza mstari wa mabadiliko mwishoni ikiwa hakipo.
- `setSuffix(suffix)` huainisha kiendelezi cha pamoja; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` na `setBinSuffix` huzibatilisha kando kwa aina husika ya rasilimali.
- `setEmit(emit)` inahakikisha andiko la rasilimali zisizo za utaratibu. Kiambishi kinapokea `(buf, kind, ext, hash)` na kurejesha ukingo wa rasilimali. Ukingo wa Markdown lazima ubebane na `.md` mwishoni.
- `setS3Hooks(false)` huruhusu mchapishaji wa nje kuchukua udhibiti wa vikundi viwili vya vitu, huku ikiruka maitisho ya kuchapisha iliyowekwa katika usanidi.
- `setConcurrency(n = 16)` huweka kikomo cha idadi ya maitisho za kuandika rasilimali za kawaida zinazoendeshwa kwa wakati mmoja. Uandikaji wa kumbukumbu na diski uliojengwa ndani hutekelezwa moja kwa moja.

### Maonyesho ya Awali na Kuita-Baadhi

- `setPreview(enable)` huanzisha huduma ya ndani ya maonyesho ya awali baada ya ujenzi.
- `setHost(host)` na `setPort(port)` huainisha anwani na bandari ya kusikiliza kwa maonyesho ya awali; ikiwa haijatolewa, hutumia `preview.host` na `preview.port` vilivyo kwenye usanifu.
- `setTranslate(translate)` husajili utendaji wa tafsiri. Tafsiri inapowashwa, `translate(conf)` huitwa kabla ya ujenzi.
- `setPublish(publish)` husajili utendaji wa kuchapisha vipengele. Tu ikiwa `page` imewasha mandhari ya vipengele na kuna vipengele rasmi, `publish(conf, comp_li, version, dict_map)` huitwa. Tafadhali andika kwenye `conf.out_dir` ya kazi hii. `dict_map` hutoa kamusi zilizochambuliwa kwa kila direktiti ya kipengele.

## Uchapishaji wa nje

Ingiza `release` kutoka `@webc.site/site`. Tumia `const [url, compile] = release(cwd)` kusoma anwani ya tovuti, na baada ya kulinganisha kikoa cha rasilimali, ita `await compile(cdn_prefix, progress)`. `progress` ya hiari hupokea jina la hatua na idadi.

Hatua hizi mbili hushiriki `site.nt` iliyosomwa mara moja. Kijenzi hurudisha `[assets, pages, lang_li]`, na upande wa mwito unawajibika kupakia, ukiruka callback ya uchapishaji ya tovuti.

## Matokeo ya Ujenzi

Njia, maonyesho na kamusi hushiriki wigo wa uchapishaji. Tovuti ya maonyesho huchanganua kutoka vipengele rasmi na kiingilio cha tovuti; tovuti ya biashara hukusanya vipengele kwa kufuata marejeleo ya tovuti pekee. Kurejelea rasimu moja kwa moja au kwa njia isiyo ya moja kwa moja hutaripoti mnyororo wa utegemezi. Uchoraji wa upande wa seva na usambazaji wa vipengele hutumia tena kamusi zile zile. Ujenzi wa uzalishaji hutoa msimbo chanzo wa kiingilio moja kwa moja kwa kifungashio, na husoma skripti na mitindo kutoka grafu ya utegemezi ya kiingilio. Huduma ya uendelezaji na `webc gen` pekee ndizo huandika `site/.gen`.

`page` na `s3` hushirikiana katika mchakato wa kuzalisha aikoni, faili tuli na script za nyuzi za huduma. Faili tuli pamoja na mitindo katika usanidi hukaguliwa pamoja; kiungo laini kinachoelekea rasilimali za rasimu kitasitisha ujenzi. Ujenzi wa diski hunakili moja kwa moja faili tuli za kawaida, na aikoni zinazozalishwa huandikwa tu kwenye saraka ya matokeo. Kifurushi cha vipengele cha `page` hutumia moja kwa moja orodha ya upakuaji na faili zilizo kwenye kumbukumbu. Tovuti za kawaida za biashara hazizalishi saraka ya vipengele au kiingilio cha maonyesho. `app` huserialisha data ya ukurasa kwa lugha moja baada ya nyingine, na baada ya ufungashaji data hiyo huandikwa kama kigezo kwenye script ya nje ya mtandao, ili kuepuka kifungashio kuchambua data ya ukurasa wa tovuti nzima.

`await job.build()` hurudisha muhtasari wa ujenzi huu:

- `mode`: hali ya sasa ya ujenzi.
- `page` na `app` zinarudi `out_dir` na `cdn_out_dir`.
- Hali ya S3 hurudisha `s3: [assets, pages]`. Hizi mbili zinahusiana mtawalia na kikoa huru cha rasilimali na tovuti kuu, na huhifadhi kwa ufunguo wa kitu `[Buffer, aina ya MIME, muhtasari kamili?]`. Mwandishi wa rasilimali aliyejengwa hutoa muhtasari kamili kwa ajili ya kutumika tena na mchapishaji; muhtasari wa matokeo ya kurasa na ya uandishi maalum huhesabiwa na mchapishaji. Ufunguo wa ukurasa wa mwanzo ni `index.html`; funguo za ukurasa wa mwanzo wa lugha na hati zina umbo kama `zh`, `zh/doc/dev`, na aina ni `text/html; charset=utf-8`.
- `comp_li`: orodha ya majina ya vipengele vilivyoshiriki katika ujenzi.
- `lang_li`: Orodha ya lugha za tovuti hii, iliyopangwa kwa mpangilio wa menyu ya lugha.
- `route_li`: orodha ya njia za toleo za kurasa, bila viambishi vya lugha.
- `lang_hash_li`: orodha ya hashi za rasilimali za kila lugha katika umbo la `[i18n_hash, data_hash]`.
- `cdn_prefix` ni kiambishi cha awali cha anwani ya rasilimali kinachotumika pamoja na skripti, data, kamusi na fonti.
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

- `url` ni anwani kuu ya tovuti, na `name` na `author` hutumiwa kwa metainfo za kurasa.
- `from` husawisha lugha chanzo. Mkusanyaji hupata kurasa kutoka kumbukamba ya lugha hii, huelea hali ya utoleaji na kuweka muda wa marekebisho ya asili.
- `lang.default` huweka lugha inayotumika wakati mteja hana lugha inayolingana; kwa msingi ni `en`, na lazima iwe kwenye orodha ya lugha za tovuti. Ukikagua ukurasa usio na kiapeni cha lugha, kwanza upime chaguo kilichohifadhiwa, kisha lugha ya kivinjari, na hatimaye tume `lang.default`.
- `lang.order` huweka lugha zinazowekwa upande wa juu kulingana na mpangilio wa orodha. Mfano ulioko hapo juu umeandika Kiingereza na Kichina cha Ufupi kuwekwa upande wa juu; lugha moja inaweza kutajwa mara moja tu, na lugha zisizowashwa zinakaliwa.
- Lugha zingine zimepangwa kwa mpangilio ulioundwa ndani, na lugha za kibinafsi zimepangwa kwa mada kwenye hatima. Ukikata `lang.order`, lugha zote zinaendelea kutumia mpangilio ulioundwa ndani. Kizalishaji kinatengeneza moja kwa moja `LANG_LI` iliyopangwa, na mpangilio hauubadilishi `lang.default`.
- `out` husawisha kumbukamba ya chini ya matokeo.
- `li` huweka viungo vya nje vya upau wa juu kwa mpangilio wa uandishi. Majina ya funguo huanza na herufi ndogo na yanaweza kujumuisha herufi ndogo, tarakimu, kistari na mstari chini, yakilingana na majina ya madarasa ya aikoni katika [LinkMenu](https://webc.site/zh/ui/LinkMenu). Thamani ni anwani kamili ya HTTP au HTTPS. Ikiwa ni tupu, kiingilio hufichwa; ikiwa kuna kipengele kimoja tu, kiungo hufunguliwa moja kwa moja.
- Nakala, kamus, kimbunga na historia zipo katika `pug/`, `i18n/`, `entry/`, `history.csv` chini ya kumbukamba ya tovuti.
- `doc_comp` huainisha vipengele vinavyotumiwa kwa nyaraka za Markdown; chaguo-msingi ni `Code`, `H1`, `Md` na `O`.
- `css` ni orodha ya majedwali ya mitindo ya jumla; hali ya `app` huiyapuuza.
- `math.font` ni hoja ya mitindo ya herufi inayopakishwa kwenye kurasa zenye fomula, huku `md` ikidhibiti viungo vya hati, mandhari na mawasiliano ya msingi ya picha pamoja na mtindo wa kufungua viungo vya nje kwenye dirisha jipya.
- `favicon` inadhibiti faili ya chanzo ya ikoni ya tovuti, rangi ya mandhari, nafasi ya tupu, jina na rangi ya mada, huku hali ya `app` isizalishi ikoni.
- `preview.host` na `preview.port` ni thamani za chaguo-msingi za huduma ya taifuni.
- Kwa msingi hutumia `pug/404.pug` na `view/http404.js` zilizoundwa ndani kuonyesha ukurasa wa 404; unaweza kuandika upya kwa `site/pug/404.pug` au `site/view/http404.js` ndani ya tovuti yako, au kufunga kwa kuweka `not_found: false` kwenye `site.nt`.

### Mipangilio ya lengo na uwasilishaji

Kipande cha `page`, `app`, na `s3` kinafunika mpangilio wa mtindo wake. Faili la `publish.js` katika maktaba ya tovuti linautoa kama chaguo-mwanzo kitu cha `{ page, app, s3 }`, ambacho linachanganyishwa kwenye mpangilio lengwa wa mtindo husika.

- `prefix` huchungua kiingilio cha mawasiliano ya rasilimali zisizobadilika, `page` kwa chaguo-msingi ni `/a/`, `s3` lazima iwekwe kwenye mawasiliano ya chanzo tofauti na tovuti.
- `cdn_out` huweka sanifu ya rasilimali mahali, hutumika katika chato ya mahali pekee. `suffix` huweka mwisho wa rasilimali. Markdown daima unabeba `.md`.
- `extensionless` inadhibiti kama mshupavu wa rasilimali utaondolwa au la.
- `importmap` huchungua ramani ya vikose vya nje. Jina na mawasiliano lazima yamalizwe kwa `/` au yote hayamalizwi kwa `/`. Hali ya `app` lazima ibunde vikose vyote kwa awali, haiwezi kubaki na ramani ya kuingiza.
- Katika `publish.js`, sanidi `s3.publish(assets, pages)`. Kijengaji hukusanya orodha kamili kwenye kumbukumbu na kusubiri maitisho ya kuchapisha ikamilike. Vikundi vyote viwili vya vitu hutumia njia kama ufunguo na `[Buffer, aina ya MIME]` kama thamani. Ikiwa maitisho haijawekwa, hujenga tu.
- S3 huzalisha na kukandamiza HTML kwa lugha mbalimbali. Viungo vya lugha nyingi huandikwa kwenye ramani ya tovuti.
- Chati ya skrini ya kwanza inahifadhiwa katika [wait.svg](../../src/svg/wait.svg). Wakati wa kujenga, nakala moja tu ya SVG inawekwa ndani, `.W:before` na `.W:after` zinashiriki anwani moja ya `data:`, bila haja ya kuomba picha nyingine. Peteni mbili zinazunguka kwa kasi tofauti, zikitolea hisia ya mtiririko kwenye mpini wa ndani. Kubadilisha chati hii hubadilisha HTML yote inayotumia.
- Kilele thabiti cha kuingia `/B.js` kwanza huandikisha ramani ya uvutaji, kisha hulazisha style na skripti za moduli kwa ushirikiano. Baada ya maombi yote kuisha, taja `W` inatolewa kutoka kwenye `body`. Iki mfumo umewekwa kupunguza mienendo, chati hubaki kimuundo; iki skripti zimezimwa, maandishi ya kimuundo yanaonyeshwa moja kwa moja.
- Wakati wa kutoa, weka `Content-Type` kulingana na aina ya kitu. Tuma kwanza rasi za hesi. Wakati wa kuunganisha kwa mara ya kwanza, andika `B.js` kwanza, kisha andika kurasa za kawaida na ukurasa mkuu. Kutoa baadaye, badilisha `B.js` baada ya ukurasa mkuu. Weka `Cache-Control: no-store` kwa `/B.js`, na uipeleke CDN na wethri za huduma kusikamata sakaa.
- `webc site s3 --preview` hutoa kurasa na rasilimali tuli moja kwa moja kutoka kwenye kumbukumbu, huku ikiruka maitisho ya kuchapisha. Isipokuwa njia ya mizizi, anwani zinazoishia kwa mstari wa mbele hupelekwa kwa 301 kwenye anwani zisizo na mstari wa mbele, huku vigezo vya uchunguzi vikihifadhiwa.

### Njia na Maelekezo

Kusogea ndani ya tovuti, upau wa pembeni unaohitajika huamuliwa kwa mujibu wa njia; maandishi ya kuu na upau wa pembeni huingizwa kwa pamoja. Upau wa pembeni na utafutaji zenye anwani sawa hushiriki ombi linaloendelea, na ombi hilo halitashtishwa hadi mtumiaji wa mwisho aondoke. Programu za nje ya mtandao huingiza data iliyojumuishwa moja kwa moja.

`nav` na `route` zote hutumia njia ya matokeo `out` kama kichungi; vitufe vya ndani ya `nav` huonekana kwenye mfungo wa juu kwa mpango wa kuandika, utawanyiko unacholingana huchukua kipambano cha kudumu cha `out` (mfano `doc/{path}` inalingana na `doc` na `doc/*`). Kitenzi cha `nav` chenye kielekezo lazima kielezeshe `href` wazi (mfano `href: doc`).

Vifungo vinavyotumika kwa kila kipengele ni ifuatayo:

- `i18n`: inatumika kwa `nav` pekee, kitufe cha tafsiri kinacholingana, chaguo-msingi ni `out`.
- `href`: inatumika kwa `nav` pekee, njia ya matokeo ya lengo la kiungo cha usafirishaji, chaguo-msingi ni `out`.
- `src`: muundo wa faili la chanzo, huingilia `{lang}`, `{name}` na `{path}`. Ilikamua linachukuliwa kuwa ukurasa wa wingu wenye matokeo pekee.
- `view`: jina la muonekano wa kuchora, kwa chaguo-msingi `doc`.
- `ignore`: orodha ya majina ya faili au njia za uwiano zinazokatalizwa.
- `rss`: ikiwekwa kama `true`, inawezesha RSS ya chaguo-msingi, pia unaweza kuandika jina la chaneli.
- `back`: lengo la kurudi, linaundwa na `out`, kitufe cha tafsiri `i18n` na `mode` (`all` au `mob`).
- `href_base`, `dir_base`, `img_base`: zinavuta mawasiliano ya msingi ya viungo vya hati, mandhari na picha.
- `ext_blank`: inavuta kama viungo vya nje vitawashwa kwenye dirisha jipya au la.

Njia za rasilimali za nyaraka zinaingia `doc/{path}` na `href: doc`:

- `README.md` huingizwa kwenye njia ya kundi (kundi la mizizi `README.md` hutoa `doc`, kundi la ndani `<dir>/README.md` hutoa `doc/<dir>`).
- Ikiwa tovuti imethibitisha njia ya `doc/*` yenye `{lang}`, ni lazima kutangaza mpangilio wa upau wa pembeni usio na upendeleo katika `<doc_root>/index.nt` (huingilia orodi ya usawa au maelezo ya kukokotana, vifungo vinaweza kukamua kitufe cha `.md`). Ilikamua au kuwa tupu, mchakato wa kutengeneza huchimwa mara moja.
- I `index.nt` ikamua `README`, ukurasa wa mwanzo wa rasilimali `doc` bado hukaa mbele kabisa; kurasa zisizo kwenye orodi zinaongezwa mwisho kwa mpangilio wa herufi wa njia.
- `name.md` ndani ya kundi la ndani, ikiwa kuzuuana frontmatter kimefanywa na kuna kichwa cha kiwango cha kwanza moja tu (`# Kichwa`), inatumika kama alama ya kundi la kundi hili, haijalengwa kama ukurasa wa pekee; tafsiri ilikamua husimama kwenye kichwa cha lugha ya chanzo. `name.md` yenye maudishi bado hushughulikiwa kama ukurasa wa kawaida.

Kurasa huandaliwa kwa mpangilio thabiti kulingana na njia ya utoaji; kwa utoaji kimoja, chanzo cha kwanza kilichogunduliwa ndicho kinachobaki pekee.

- Wakati wa uchapishaji, `publish: false` iliyo kwenye kichwa cha maandishi ya chanzo huondoa njia, vipengele, kamusi na fahirisi za lugha nyingi zinazohusika. Ikiwa kipengele kilichochapishwa au maonyesho yake kinarejelea rasimu moja kwa moja au kwa njia isiyo ya moja kwa moja, ujenzi hutaratibu mnyororo wa utegemezi na kusimama.
- Ikiwa tafsiri ya ukurasa uliochapishwa haipo, ni tupu, au imeandikwa kama rasimu pekee, ujenzi hujumuisha makosa na kuhifadhi direktiti ya awali ya uchapishaji. Kukosekana kwa neno kamusini pia kuzuia uchapishaji.
- Mtindo wa maendeleo (`webc dev`): kurasa na vipengele vilivyobainishwa kama `publish: false` bado huonyesha muhtasari, kiini na onyesho, na huandikwa lebo ya «Haijatolewa» kwenye kadi na kichwa, lakini hazuingizwi katika `llms.txt`, `sitemap.xml` wala RSS. Tafsiri zisizo wazi hazithibiti kuona lugha zilizopo; kutembelea njia ya lugha ya hati au blogi ambayo bado haijatafsiri hurudisha 404.

## Kambi ya Lugha Nyingi

Kwenye `site.nt`, weka `url` kuwa anwani kamili ya tovuti rasmi, kwa mfano `https://webc.site`. `page` na `s3` zote zinasambaza faharisa ya lugha na ramani ya tovuti kwenye tovuti kuu. Seva ya maendeleo hutumia njia za `page`. Programu ya nje ya mtandao hutoa `index.html` na `app.js` pekee.

- `/llms.txt` inaweka kambi ya hati kwa lugha, lugha ya chaguo-msingi iko mwanzoni.
- `/zh/llms.txt` inagawanya kwa usajili, bloji na vifaa, ikiwepo kichwa, maelezo na njia za Markdown. Lugha nyingine ziweke `zh` badala ya kiingira cha lugha husika.
- `/sitemap.xml` ni kambi kamili ya kutuma kwa injini za utafutaji. Kila lugha huanza na faili kama `/zh/sitemap.xml.gz`, ikizidi URL 50,000 au 50 MiB baada ya kufungua, endelea na `sitemap-2.xml.gz` na sehemu nyingine. Wakati wa uwekaji, toa faili za gzip kama ziko, usizipinde tena.
- Kila kumbukumbu ya ramani ya tovuti huandaa anwanga ya ukurasa wa rasmi tu, huorodhesha tafsiri zinazopatikana na `x-default` inayoelekea `lang.default`. Maandishi ya msingi yana rekodi ya zamani, `lastmod` huwekwa. Tafsiri haina rekodi ya marekebisho peke yake, hivyo uga huo huachwa.

### Maudhui Mkuu ya Markdown

Kutolewa kwa maudhui hufanyika tu kwenye kurasa zenye faili za chanzo. Ujenzi hutoa data ya kichwa, na faili za hifadhi pamoja na picha zinarejelea anwani ya msingi ya `md`.

- `page` hutoa faili kama `/zh/index.md`, `/zh/doc/dev.md` moja kwa moja. Mada tofauti zinaweza kuunganishwa kati kwa njia hizi.
- Hali ya S3 huweka maandishi ya mwili ndani ya mkusanyiko wa rasilimali, kwa jina la ufunguo `<hash>.md` na aina ya `text/markdown; charset=utf-8`. Kijengaji huanza kwa kubainisha anwani ya maandishi ya mwili, kisha huzalisha kurasa na fahirisi zinazorejelea anwani hiyo.
- Katika hali ya `s3`, viungo vya nyati kwenye maudhui vinaelekea kurasa za tovuti kwa lugha inayofaa, na kuepuka jina la faili la nyati mbili kuongozwa na jina jingine. Kurasa ya tovuti hutoa anwani ya Markdown ya toleo la sasa.

Skrini ya kwanza na navigesheni za baadaye hushirika kazi ya ukusanyaji wa moduli kulingana na nambari ya mandhani. Wakati wa kubadilisha makala, koodi ya mandhani iliyokusanywa tayari hutumika tena, huku maelezo ya ukurasa na hali ya kuunganishwa bado yakiendeshwa na ukurasa wa sasa. Baada ya kushindwa kwa ukusanyaji, navigesheni inayofuata itaomba upya moduli hiyo.

Kurasa zinaingila kambi ya lugha kwa `rel="describedby"`, na kuingila maudishi kwa `rel="alternate" type="text/markdown"`. Ukibadilisha ukurasa au lugha, eneo rasmi, viungo vya lugha, muhtasari wa kushiriki na data ya muundo hubadilishwa pamoja. Kurasa 404 imewekwa `noindex`.

Muundo unarejelea [llms.txt](https://llmstxt.org/), [protokoli ya ramani ya tovuli](https://www.sitemaps.org/protocol.html) na [Mwongozo wa Google wa kurasa za mtandao za lugha nyingi](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Faili za Umma

`public/` katika msingi wa mradi inalingana na njia ya msingi ya tovuti. Wakati wa maendeleo, Rsbuild inatoa faili, `page` inainakili katika sanifu ya chato, mtindo wa S3 unaiandika katika seti ya vitu vya tovuti kuu. Programu ya nje haijumuishi faili hizi.

- Ikonu ya tovuti inasoma `logo.svg` katika sanifu ya tovuti. Ujenzi wa mahali unainakili faili ya chanzo kama `public/favicon.svg`. Mtindo wa S3 unatengeneza kitu kama hicho kumbukumbu. Mitindo mawili mwanza unatengeneza `favicon.ico`, PNG na orodha ya programu. Kivinjari kinasoma ikonu ya kichwa kutoka `/favicon.ico`.
- Wakati seva ya maendeleo inapochanganua njia, huingiza maandishi ya asili tu; tafsiri ya lugha inayolingana huingizwa tu wakati kurasa, saraka au fahirisi inapofunguliwa. Matokeo ya tafsiri na ya ukosefu wa tafsiri yote hahifadhiwa kwenye kash hadi uchanganuzi ujao. Kabla ya kutolewa, tafsiri za kurasa zote bado hutathminiwa.
- Seva ya maendeleo hufanana uhifadhi wa muda mfupi katika saraka za wavuti, vipengele na viwahi kuwa ukaguzi mmoja. Ukaguzi hufanyika kwa mpangilio, na baada ya mafanikio, njia hubadilishwa. Ikiwa kuna kosa katika usawazi, ukurasa uliopo hudumishwa; baada ya kubaini na kuhifadhi upya, unaweza kujaribu tena.
- Seva ya maendeleo inasikiliza faili ya chanzo ya ikoni. Baada ya kuhifadhi, ikoni inatengenezwa tena kiotomatiki na kurasa inapokea arifa ya kufurahisha. Ikiwa SVG kwa sasa haiwezi kuchanganuriwa, ikoni ya toleo la mbele huandikishwa, baada ya kurekebishwa mabadiliko yanaendelea.
- Orodha ya matumizi inatoa ikoni ya wazi na ikoni inayoweza kufutwa kwa pikseli 192 na 512 kwa kipekee. Ikoni inayoweza kufutwa na ikoni ya kugusa ya Apple hutumia `favicon.bg` kama rangi ya mandhari. `favicon.pad` inamaanisha nafasi ya tupu ya upande mmoja kwenye uchoraji wa vitengo 64, kwa chaguo-msingi 12. Ikoni inayoweza kufutwa liachiwe angura 14, kughodhi kama pembe zote nne za mchoro wa mraba zipo ndani ya [enepo la salama la duara](https://www.w3.org/TR/appmanifest/#icon-masks).
- Wasilisha faili za chanzo za ikoni, mipangilio ya tovuti na faili za umma zinazolindwa kwa mikono. Ikoni na orodha ya matumizi zilizozalishwa kiotomatiki chini ya `public/` hazihitaji kuwasilishwa, majina ya faili yanaangaliwa kwenye `.gitignore` kwenye mandhari kuu ya mradi.
- Anza la kwanza litatengeneza `robots.txt` ikikosekana, kisha marekebisho ya mkono yanabaki. Ikiwa mtandao unabadilika, weka sawa mawasiliano ya ramani ya tovuti yaliyomo ndani.
- Unaweza kuweka faili ya uthibitisho wa mtandao kwenye `public/`. Ramani ya tovuti na RSS huundwa kulingana na njia, haihitaji mlinzi wa mkono.

## Vifaa vya Msaada

Wakati wa kuingiza kwa njia, vifaa vya msaada vya kujenga vifuatavyo vinafichuliwa:

- `confLoad(options)` ya `@webc.site/site/conf.js`: viingira ni `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, inarudisha vifaa vya tovuli vilivyopangwa.
- `@webc.site/site/dev.js` kwa chaguo-msingi hutoa kitendakazi cha kuwasha kivinjari cha maendeleo, viingira ni `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- `@webc.site/site/route.js` ina `routeScan(conf)`: inarudisha `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Kurasa zenye faili za asili huingiza maandishi ya kuu kupitia `page.source.text(lang)`. Mahali ambapo hapo awali kulikutwa `text.get(lang)`, sasa kubadilishwa kuita funksi hii; kuamua kama kuna tafsiri au la kunatolewa kwa kulinganisha na `undefined`.
- [Chombo cha mstari wa amri](https://www.npmjs.com/package/@webc.site/cli) tayari limeandika kurudi za tafsiri na utoaji wa vipu.
