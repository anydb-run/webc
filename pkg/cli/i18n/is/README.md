# @webc.site/cli

`webc` er skipanalínutæki sem sér um grindargerð íhluta, heita uppfærslu og aðhald, tvískrefa smíðun sjálfstæðra Web-íhluta, niðurhöfðun og uppsetningu íhluta án npm, fleirmála þýðingu og þýðingarskránningu og smíðun kyrrstæðrar kynningarsíðu.

Hver undirmagnun er jafnframt útflutt sem eining eftir slóð og má kalla forritlega í Node- eða Bun-skriptum.

## Uppsetning

Setja upp skipanalínutækið í heild (þarf fyrst að setja upp [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Notkun

Búa til og forskoða einn íhlut eða heila sýningarsíðu:

```sh
# Búa til grind fyrir íhlut, snið, orðasafnsfærslur og sýnidæmishönnun undir ui/Alert
webc new Alert

# Ræsa þróunarsvörvun fyrir heila sýningarsafnið
webc dev

# Ræsa villuleitarservera fyrir einn íhlut
webc dev Copy
```

Keyrðu `webc add api` til að setja upp sjálfgefnar stillingar fyrir vevsóknir, staðfestingarkóða og innskráningarspjör. Hver eining sem tekur þátt í upphafsstillingunni varðveitir eigin `default.js`; eftir staðbundnar breytingar verða þær varðveittar við endurtekna uppsetningu. Notkun `--force` yfirskrifa staðbundnar breytingar. Nánar upplýsingar: [Upphafsstilling allrar vefsíðunnar](https://webc.site/zh/ui/api).

Smíðaðu sjálfstæða einingu í tveimur skrefum og hlaððu henni niður í markmappuna.

```sh
# Fyrsta skrefið: Safna ui/ í niðurhalsfæran íhlut með lesanlegum, hlutfallslegum slóðum og án npm-undanhalds (dist/dl)
webc dl

# Annað skrefið: Búa til þjappað útafni frá dist/dl fyrir CDN/npm-útgáfu með URL-innleiðslu á netinu (dist/pub)
webc pub

# Hlaða niður Copy og undanhaldsíhlutum þess frá sjálfgefnum npm-CDN í src/ui (án þess að breyta package.json)
webc add Copy

# Hlaða aðeins niður tilteknum málum eftir þörf og stilla uppruna eða úttaksmöppu
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Þýddu og smíðaðu kynningarsíðu eða málpakka:

```sh
# Staðfesta .nt-málfræði og framkvæma aukningarþýðingu með @i18n.site/sdk
webc tran

# Þýða aðeins málauðlitið yfir í dist/i18n
webc i18n

# Smíða sjálfstæða kynningarsíðu (flýtir jafnframt út /c/ netíhlutapakka og málpakka fyrir sýnidæmi með lúmskri hleðslu eftir íhlut), ræsa má staðbundna forskoðun
webc site --preview
```

## Skipanalínustiklar

### `new <name>`

Búa til grind fyrir hreinan fallfyrirmyndaríhlut í tiltekinni íhlutaskrá og stofna jafnframt `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` og `demo/i18n/<from>/_.nt`.

- `<name>`: Skyldur staðarstikill, nafn íhlutar
- `--ui-dir`: Rót íhlutasafns, sjálfgefið `ui`
- `--from`: Upprunamálskóði, sjálfgefið `zh`

### `dev [comp]`

Ræsa einangraðan aðhald fyrir einn íhlut eða þróunarþjón fyrir kynningarsíðu.

- `[comp]`: Valfrjálegt íhlutanafn; ef sleppt er er sýningarsvörvun heildarsíðunnar ræst
- `--ui-dir`: Rót íhlutasafns, sjálfgefið `ui`
- `--site-dir`: Kóðamappa sýningarsíðunnar, sjálfgefið `site`
- `--conf, -c`: Slóð að stillingarskrá síðunnar; sjálfgefið er að lesa `<site-dir>/site.nt`
- `--from`: Upprunamálskóði, sjálfgefið `zh`
- `--ext`: Yfirskrift á útdráttarheiti leiðsögunnar á síðunni
- `--port`: vevjavilluleitahlið, sjálfgefið `3000`
- `--host`: Netfang sem hlustað er á, sjálfgefið `127.0.0.1`

### `dl`

Fyrsta smíðaskref: Safna íhlutamöppu í lesanlegt, sjálfstætt ESM-safn án npm-undanhalds (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, sameiginleg keyrsluumsögn `_/` og `manifest.json`).

- `--ui-dir`: Rót íhlutasafns, sjálfgefið `ui`
- `--from`: Upprunamálskóði, sjálfgefið `zh`
- `--out`: Úttaksmappa, sjálfgefið `dist/dl`
- `--tran`: Framkvæma `tran`-aukningarþýðingu fyrir smíði, sjálfgefið `false`

### `pub`

Annað smíðaskref: Lesa aðeins úttaksmöppuna `dl` og búa til tvílags útgáfupakka með þjappaðum `<Comp>.js` í rótinni (CSS innfelldur, `svg/<hash>.js` aðskilið og endurtekningslaust, `i18n/<Comp>/<lang>.js` í eigin íhlutamöppu) og undirmöppunni `dl/`.

- `--dl`: Úttaksmappa fyrsta smíðaskrefsins, sjálfgefið `dist/dl`
- `--out`: Úttaksmappa útgáfupakksins, sjálfgefið `dist/pub`
- `--name`: Nafn á `package.json`-pakka sem bær er búinn til, sjálfgefið `@webc.site/ui`
- `--ver`: Tiltekið útgáfunúmer pakksins; ef sleppt er er `package.json` í núverandi vinnslumöppu lesið eða `0.1.0` notað sem varnir

### `add <comp..>`

Hlaða niður npm-frjálsum íhlutum og yfirfærsluundanhaldum frá útafni fyrsta skrefsins `dl` í áfangamöppu án þess að breyta `package.json` gestsins. Halda jafnframt `cache.csv` í úttaksmöppunni til að vernda staðbundið handbreytt efni (ef staðbundið breyting er fundin er sjálfgefið sleppt henni án yfirskriftar).

- `<comp..>`: Skyldur staðarstikill; styður íhlutanafn (`Copy`), pakkaskilgreint heiti (`@scope/pkg@ver/Comp`) eða netslóð
- `--from, --src`: Uppruni íhlutarins; styður npm-pakkafag, staðbundna möppu eða fjarlæga HTTP-slóð; sjálfgefið er `@webc.site/ui`
- `-o, --out`: Áfangamappa fyrir skrif, sjálfgefið `src/ui`
- `--lang`: Listi yfir málsköð sem hlaðið er niður (upprunamálið er alltaf varðveitt; ef sleppt er eru öll tiltæk mál hlaðin niður)
- `--force`: Yfirskrifa staðbundið handbreytt efni þegar það er til staðar, sjálfgefið `false`

Íþættir sem styðja fleiri tungumál nota tiltæka innleiðingu á háðinu `$i18n/_.js`. `webc dl` þýðir inngang íþáttarins, hjálpar JS-einingar sem inngangurinn vísar í og `$i18n`-fjölvið í `default.js`. `webc add` setur þessa einingu upp sjálfkrafa; til að setja hana upp eina sér er notað `webc add '$i18n'`, og eftir birtingu á CDN er samsvarandi skrá `$i18n.js`.

### `site [mode]`

Veldu smíðarstillingu með `webc site app`, `webc site page` eða `webc site s3`. Ef ekkert er tilgreint er smíðað í `page`-stillingu. Innan geymslunnar má nota `bun site` í stað `webc site`.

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

- `app` hentar fyrir WebView á farsímum. Inngangurinn notar slóðir á forminu `#/zh/doc/dev`. Síðugögn, sýnishorn, orðaskrár og kóðaháð eru öll tekin með í eina JS-skrá. Stíllinn er innbyggður í pakkan og kerfissniðrit eru notuð. Viðskiptaviðmótin eru enn veitt af forritinu sjálfu.
- `page` setur allan `page/` inn í rót vefsíðunnar. Sérhver slóð býr sjálfkrafa til `index.html` í viðeigandi möppu; með því að opna `/zh/doc/dev` má lesa forskapað skjal. Færslur innan vefsíðunnar hlaða JSON ef þörf krefur. 404-síða, RSS, vefsvæðiskort, tákn og komponentapakkar undir `/c/` eru varðveittir.
- `s3` hleður fyrst upp hlutum í `assets/` á sjálfstætt auðlindadómene eftir Content-Type sem tilgreint er í `mime.json` og birtir síðan `www/`. Auðlindadómeneð verður að leyfa aðalvefsíðunni að lesa með CORS, og umfangsviðmiðunarsvæði vafrakökna aðalvefsíðunnar verður að útiloka auðlindadómeneð. HTML- og SEO-skrár verða eftir á aðalvefsíðunni.

Skrifaðu birtingarstillingarnar í `site/site.nt`; þegar stillingu er skipt um er aðeins nafn stillingarinnar sent.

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

- `out` er sameiginleg úttaksrót fyrir allar þrír stillingar. `ui_dir` tilgreinir möppu komponentasafnsins en `from` tilgreinir upprunatungumálið.
- `page.prefix` tilgreinir auðlindaslóðina, sem er sem stendur `/a/`. Ef hún er breytt í `/static/` verða auðlindirnar einnig skrifaðar í `page/static/`.
- `s3.prefix` skal innihalda sjálfstætt auðlindadómene og slóð. Skiptu um dæmisdómeneð fyrir birtingu. Ef `s3.extensionless` er stillt á `false` varðveitast upprunalegar skráarendingar allra skrágerða.
- Í báðum vevstíllum má stilla `ext: .html` til að varðveita skráarendingu síðna og `cdn_out` til að tilgreina sérstakt úttaksmannvirki fyrir auðlindir. Úttaksmappinn er túlkaður miðað við vinnslumöppuna og er hreinsaður við smíði; notaðu því sérstaka möppu.
- Með því að stilla `tran: true` á efsta stigi má keyra aukna þýðingu fyrir smíði; þetta er óvirkt sem sjálfgefið.

`publish` vísar til JS-stillingarskrár í sömu möppu og `site.nt` sem hleðst inn við smíði. Dæmið hér á eftir lætur Page pakka háð en S3 hlaða tiltekinni útgáfu af `icode` frá jsDelivr. Ef Page notar sömu kortun skal bæta `page: { importmap }` við úttakshlutinn.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Lyklar í `importmap` geta samsvarað einingum nákvæmlega eða notað pakkaformæli sem endar á `/` til að samsvara undirslóðum. Gildi formælis kortunar verða einnig að enda á `/`. Ef engin kortun er tilgreind eru staðbundin háð pakkuð. App pakkar alltaf háð.
- Sem sjálfgefið eru skrár aðeins vistaðar á disk. Til að hlaða þeim upp við smíði skaltu bæta `async upload(key, buf, mime)` við `s3`-stillingu í JS-skránni. Skrifaðu `buf` óbreytt í hlutinn sem samsvarar `prefix + key` og stilltu Content-Type á `mime`. Smíðibúnaðurinn bíður þar til upphleðslan lýkur; ef hún mistekst skal kasta undantekningu. Afturkallsgildið tekur ekki þátt í nafngift.
- Nafn auðlindarinnar byggist á hashgildi endanlegs efnisins. Smíðibúnaðurinn vinnur fyrst úr tilvísuðum skrár, endurskrifaðir síðan tilvísanir og reiknar hashgildi skrár á næsta stigi. Ef skipting í hluta myndar hring mistekst smíðin og tilvísunarkeðjan er kynnt.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` eða `-c` tilgreinir stillingarskrá vefsíðunnar; sem sjálfgefið er lesið `site/site.nt`.
- `--preview` ræður forskoðunarþjónu eftir smíði; aðgangsstöðin er ákvörðuð af `preview.host` og `preview.port`.

### `i18n`

Skanna öll orðalög íhluta í möppunni og safna málpökkum annaðhvort sem íhlutaeiningum í þróunarástandi eða sem samantektum eftir innihaldshashi í framleiðsluástandi.

- `--dir`: Listi yfir möppur sem skannað er í, sjálfgefið `['ui']`
- `--from`: Upprunamálskóði sem gripið er til baka, sjálfgefið `zh`
- `--mode`: Safnunarstilling; styður `prod` og `dev`, sjálfgefið `prod`
- `--suffix`: Eftirlit fyrir framlengingu framleiðslupakkskrár; ef sett er í tómt streng eru hreinn hash-nöfn gefin út, sjálfgefið `.js`
- `--out`: Staðbundið úttaksmappa, sjálfgefið `dist/i18n`
- `--s3`: Hlaða framleiðslumálpökkum upp á hlutgeymslu og setja afturkomuslóðirnar í `lang_map`, sjálfgefið `false`
- `--tran`: Kalla `tran`-þýðingu á orðalögum fyrir safnun, sjálfgefið `false`
- `--include-demo`: Hvort orðalög úr `demo`-möppunni skuli vera með, sjálfgefið `false`

### `tran`

Fyrst er [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) notað til að staðfesta einfald `.nt`-málfræði og innfellda breytustærðir, og síðan er [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) kallað til að þýða orðalög og skjöl.

- `--dir`: Listi yfir möppur sem á að þýða; ef hann er tómur og `i18n.nt` er til staðar er framkvæmt samkvæmt reglum stillingarskrárinnar
- `-c, --conf`: Slóð að verkefnastillingarskrá
- `--from`: Upprunamálskóði, sjálfgefið `zh`
- `-t, --to`: Listi yfir málsköð fyrir áfangamál; má aðskilja með kommum eða endurtaka stikil
- `--api-conf`: Slóð að stillingarskrá fyrir API-gervihöfn (sjálfgefið er að lesa `I18N_API_CONF` eða kerfisstillingarmöppuna `i18n.site/api.nt`)
- `-j, --jobs`: Hámarkið af samfærri þýðingum í heild
- `--theirs`: Þegar Git-ágreiningamerki eru til staðar er forgangur gefinn innmáttunarsíðunni, sjálfgefið `false`
- `--purge`: Tómka goðsögn þýðinga í áfangamöppunni og hætta án þess að beina fyrirspurn til þýðingarenda, sjálfgefið `false`
- `--check`: Staðfesta `.nt`-byggingu fyrir þýðingu; sleppa má henni með `--no-check`, sjálfgefið `true`
- `--plain`: Krafast þess að þýðingarframvinda sé sýnd línulega; sjálfgefið er að framvindauppfæra sig sjálfkrafa í miðlunarskjánum, sjálfgefið gildi er `false`
- `--quiet`：Slökkva á rauntímaúttaki frá þýðingarframvindu, sjálfgefið gildi er `false`
- `--retry`：Fjöldi sjálfvirkra endurþýðingarhliðra ef sumum skrám tekst ekki að þýða, sjálfgefið gildi er `3`

## Forritunarviðmót

Undirskipanareiningarnar eru staðsettar í `@webc.site/cli/cmd/`; sjálfgefna útflutningsfallið tekur við valkostahlut eða færibreytum eftir stöðu, og heiti færibreytna eru í snákaskrift (snake_case) samsvarandi skipanalínuvalkostunum.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` býr til möppu íþáttar og skilar algildri slóð hennar.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`; sjálfgefið er `comp` tómt, `port` er `3000` og `host` er `127.0.0.1`. Skilar `{ web, url }`; í heilsíðuham fylgir einnig staðlað `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`; sjálfgefið úttak er `dist/dl` og skilar `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`; sjálfgefið er lesið úr `dist/dl` og úttakið er `dist/pub`, pakkanafnið er `@webc.site/ui`, og skilar `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`; sjálfgefin uppspretta er `@webc.site/ui` og úttak er `src/ui`. `fetchFn` má skipta út fyrir netfyrirspurnir og `cdn_li` tilgreinir lista yfir CDN-þjóna. Skilar `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`; sjálfgefið er skannað `['ui']`, hamurinn er `prod` og úttakið er `dist/i18n`, skilar `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Þegar `clear` er satt skilar það `{ cleared }`, annars þýðingarniðurstöðu SDK. `on_progress(ev)` tekur við framvinduviðburðum; reitir viðburðarins eru `kind`, `done`, `total`, `hit`, `fail`, `out` og `msg`. Einingin útflýtir einnig `progressRender(plain, out)`, sem skilar framvindubirtingu sem afturkallsfalli.
- `cmd/site.js`: `site(cwd)` skilar verkefni til að byggja upp síðu sem hefur þegar þýðingar- og íþáttabirtingu-afturköllun stillt; hægt er að halda áfram keðjustillingu og kalla á `build()`.

Sjálfgefin gildi valkosta eru sameinuð í `@webc.site/cli/const.js`, þar á meðal `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` og `DEFAULT_RETRY`.

## Stillingarskrá

### Stilling fyrir þýðingarverkefni `i18n.nt`

Þegar `webc tran` er keyrt án `--dir` er leitað að `i18n.nt` í vinnslumöppunni:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Slóð eða mynstur fyrir `i18n`-mappa sem á að skanna
- `from`: Upprunamálskóði
- `to`: Listi yfir málsköð fyrir áfangamál; ef sleppt er er þýtt yfir á öll stuððu mál

Stilling fyrir API-gervihöfn `api.nt`, orðaskrá `i18n.term.nt` og goðsagnakerfi þýðinga eru öll stýrð af [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Umhverfisbreytur fyrir hleðslu á hlutgeymslu

Þegar `webc i18n --s3` er keyrt eru tungumálapakkar hlaðnir upp eftir hashgildi efnisins með [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). `--suffix` ákveður hvort hlutir séu skrifaðir með skráarendingu eða án hennar.
