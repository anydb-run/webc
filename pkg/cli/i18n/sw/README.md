# @webc.site/cli

Zana ya mstari wa amri `webc`, inayohusika na uundaji wa miundo ya vipengele, ukaguzi wa masahihisho ya joto, ujenzi wa vipengele huru vya Web kwa hatua mbili, upakuaji na kusakinisha vipengele bila npm, utafsiri na uundaji wa lugha nyingi, pamoja na upakiaji wa uzalishaji wa Web na Lynx.

Kila amri ndogo pia hutolewa kama moduli kwa mujibu wa njia, na inaweza kuitwa kimaprogramu katika skripti za Node au Bun.

## Sakinisha

Sakinisha zana ya mstari wa amri ya jumla (huhitaji kwanza kusakinisha [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Tumia

Unda na kuangalia kipengele kimoja au tovuti nzima ya maonyesho:

```sh
# Unda kipengele, mitindo, vigezo vya maandishi na kiolezo cha kuangalia chini ya ui/Alert
webc new Alert

# Zindua seva ya maendeleo ya tovuti nzima ya maonyesho
webc dev

# Zindua seva ya ukaguzi ya kipengele kimoja, pamoja na huduma ya bundle ya Lynx na kontena ya mezani
webc dev Copy --lynx --desktop
```

Jenga kipengele huru kisichohitaji npm kwa hatua mbili, kisha kipakie kwenye direktori ya malengo:

```sh
# Hatua ya kwanza: Tafsiri ui/ kuwa kipengele kinachoweza kupakuliwa, chenye njia za kulinganisha na hakina utegemezi wa npm (dist/dl)
webc dl

# Hatua ya pili: Kutoka dist/dl, jenga bidhaa zilizobanwa zinazoweza kutumika kwa CDN/npm na kuingizwa kupitia URL mtandaoni (dist/pub)
webc pub

# Pakia Copy na vipengele vyake vinavyotegemewa kutoka CDN ya kawaida ya npm hadi src/ui (bila kubadilisha package.json)
webc add Copy

# Pakia lugha maalumu tu kulingana na mahitaji, na ubadilishe chanzo au direktori ya matokeo
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Tafsiri na jenga tovuti nzima au programu ya pande mbili:

```sh
# Thibitisha sintaksisi ya .nt na utekeleze utafsiri wa ongezeko kwa kutumia @i18n.site/sdk
webc tran

# Tafsiri tu vifurushi vya lugha vya pande mbili hadi dist/i18n
webc i18n --target all

# Tafsiri vifurushi vya lugha na jenga bidhaa za uzalishaji za Web na Lynx
webc build --target all

# Jenga tovuti huru ya maonyesho (huku ukitoa pia vifurushi vya vipengele vya mtandaoni vya /c/), na unaweza pia kuzindua seva ya kuangalia ndani
webc site --preview
```

## Vigezo vya mstari wa amri

### `new <name>`

Unda miundo ya vipengele vinavyotumia vitendaji safi ndani ya direktori iliyotajwa ya kipengele.

- `<name>`: Kigezo cha nafasi cha lazima, jina la kipengele
- `--ui-dir`: Direktori kuu ya maktaba ya vipengele, chaguo-msingi ni `ui`
- `--from`: Msimbo wa lugha ya chanzo, chaguo-msingi ni `zh`

### `dev [comp]`

Zindua seva ya maendeleo ya kipengele kimoja au tovuti nzima ya maonyesho.

- `[comp]`: jina la kipengele chaguo, likipunguzwa hudhinisha huduma ya kuonyesha tovuti nzima
- `--ui-dir`: Direktori mkuu wa maktaba ya vipengele, chaguo-msingi `ui`
- `--from`：msimbo wa lugha ya chanzo, chaguo-msingi `zh`
- `--port`：Bandari ya uchunguzi wa wavuti, chaguo-msingi `3000` (huduma ya Lynx hutumia `port + 1`)
- `--host`：Anzisha anwani ya host inayosikiliza, chaguo-msingi ni `127.0.0.1`
- `--lynx`: Zindua kwa wakati mmoja seva ya maendeleo ya ukokotoaji ya Lynx na njia ya kusasisha kiotomatiki ya `/_webc_reload`, thamani chaguo-msingi ni `false`
- `--desktop`：Kuwasha uchunguzi wa Lynx na kuanzisha host ya uchunguzi wa desktop `desktop/lynxtron`, thamani chaguo-msingi ni `false`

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
- `--from`：Chanzo cha kipengele, kinachoendana na majina ya pakiti za npm, folda za ndani au anwani za mbali za HTTP, chaguo-msingi ni `@webc.site/ui`
- -o, --out: Direktori ya kuandikia malengo, chaguo-msingi `src/ui`
- `--lang`：Kutaja orodha ya misimbo ya lugha za kupakuliwa (lugha ya asili hudumishwa daima kama chaguo la kushikilia; iwapo haikutajwi, lugha zote zinazopatikana hupakuliwa)
- `--force`: Hukandamiza kuziboa faili zilizobadilishwa kwa mkono kwenye kifaa, thamani chaguo-msingi ni `false`

### `site`

Jenga tovuti ya kuonyesha vipengele vya kimiminika inayoweza kuchapishwa, iweke orodha za vipengele katika JSON na nyaraka za Markdown kwa kila lugha, na kufungia kifurushi cha kujitegemea cha uchapishaji kwenye `/c/` (ikiwa na `/c/dl/`).

- `--ui-dir`: Direktori mkuu wa maktaba ya vipengele, chaguo-msingi `ui`
- `--site-dir`: Direktori ya msimbo chanzo wa tovuti ya onyesho, chaguo-msingi `site`
- `--from`: Msimbo wa lugha ya chanzo, chaguo-msingi `zh`
- `--out`: Direktori ya toleo, chaguo-msingi `dist/site`
- `--suffix`: Kiambatisho cha jina la faili ya kifurushi cha lugha cha hashi ya maudhui, chaguo-msingi `.js`
- `--s3`: Pakia kifurushi cha lugha cha uzalishaji kwenye uhifadhi wa vitu kwa kutumia [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), chaguo-msingi `false`
- `--tran`: Kabla ya ujenzi, kwanza tekeleza tafsiri ya ongezeko ya `tran`, chaguo-msingi `false`
- `--preview`: Baada ya ujenzi, zindua huduma ya maonyesho ya ndani ya HTTP (ikiwemo urudi nyuma wa SPA), chaguo-msingi `false`
- `--port`: Bandari ya maonyesho ya ndani, chaguo-msingi `4173`
- `--host`: Anwani ya kompyuta ya maonyesho ya ndani, chaguo-msingi `127.0.0.1`

### `i18n`

Changanua vigezo vyote vya viungo ndani ya direktori, kisha tafsiri na kutoa kifurushi cha lugha cha hali ya maendeleo kilichogawanywa kwa moduli za viungo au kifurushi cha lugha cha uzalishaji kilichokusanywa kwa hashi ya maudhui.

- `--dir`: Orodha ya direktori za kuchanganua, chaguo-msingi `['ui']`
- `--from`: Msimbo wa lugha ya chanzo ya kurudi nyuma, chaguo-msingi `zh`
- `--target`: Lengo la utafsiri, linakubali `web`, `lynx` au `all`, chaguo-msingi `web`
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
- `--retry`: Idadi ya mizunguko ya kujaribu upya kutafsiri kwa kiasi kinachowezekana ikiwa faili chache hazifaulu, chaguo msingi `1`

### `build`

Tekeleza utafsiri wa kifurushi cha lugha cha uzalishaji, kubadilisha mti wa sintaksisi ya kimafumbo wa `$i18n` na ujenzi wa pande mbili wa Rsbuild.

- `--entry`: Njia ya faili ya kuingilia; ikiwa haijatolewa, itatafuta kiotomatiki `demo/_.js` au `_.js` ndani ya kiungo cha kwanza
- `--dir`: Orodha ya direktori za kuchanganua vigezo, chaguo-msingi `['ui']`
- `--from`: Msimbo wa lugha ya chanzo, chaguo-msingi `zh`
- `--target`: Lengo la ujenzi, linakubali `web`, `lynx` au `all`, chaguo-msingi `web`
- `--suffix`: Kiambatisho cha kifurushi cha lugha cha uzalishaji, chaguo-msingi `.js`
- `--out`: Direktori kuu ya toleo, chaguo-msingi `dist`
- `--s3`: Pakia kifurushi cha lugha kwenye uhifadhi wa vitu na kuweka URL ya mtandaoni katika usanifu wa kuingilia, chaguo-msingi `false`
- `--tran`: Kabla ya ujenzi, zindua `tran` kiotomatiki, chaguo-msingi `false`
- `--desktop`: Jenga matokeo ya Lynx kwa sawa na nakili `main.lynx.bundle` hadi `desktop/lynxtron`, chaguo-msingi `false`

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

Unapowasha `--s3`, kifurushi cha lugha hupakiwa kwenye uhifadhi wa vitu kwa kutumia [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) kulingana na hashi ya maudhui; `--suffix` huamua ikiwa kitu cha kuandika kina kiambatisho au hakina kiambatisho.
