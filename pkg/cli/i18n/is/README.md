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

Smíða sjálfstæðan íhlut án npm-undanhalds í tveimur skrefum og hlaða niður í áfangamöppu:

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

### `site`

Smíða almennt útgáfu-kláraða kyrrstæða íhlutakynningarsíðu; birta fleirmála HTML, `/ls/<lang>.json`, sjálfstæða málpakka fyrir sýnidæmi íhluta `/i18n/demo/<Comp>/<lang>.js` og netútgáfu íhlutapakka í `/c/`.

- `--ui-dir`: Rót íhlutasafns, sjálfgefið `ui`
- `--site-dir`: Kóðamappa sýningarsíðunnar, sjálfgefið `site`
- `--conf, -c`: Slóð að stillingarskrá síðunnar; sjálfgefið er að lesa `<site-dir>/site.nt`
- `--from`: Upprunamálskóði, sjálfgefið `zh`
- `--ext`: Útdráttarheiti leiðsoguhlekkja (til dæmis `.html` eða tóm staflykkja)
- `--out`: Úttaksmappa, sjálfgefið `dist/site`
- `--suffix`: Eftirlit fyrir framlengingu málpakkskrár með innihaldshashi, sjálfgefið `.js`
- `--s3`: Hlaða framleiðslumálpakka aðalsíðunnar upp á hlitageymslu með [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); sjálfgefið er `false`
- `--tran`: Keyra `tran` til að þýða aðeins nýjar færslur áður en smíðin hefst (ef `i18n.nt` er í rótarmöppunni er öll þýðingin framkvæmd samkvæmt reglum hennar); sjálfgefið er `false`
- `--preview`: Ræsa staðbundinn HTTP-forskoðunarþjón eftir smíðina (með 404-afturköllun); sjálfgefið er `false`
- `--port`: Staðbundið sýningarsvörvunarport, sjálfgefið `4173`
- `--host`: Staðbundið sýningarnetfang, sjálfgefið `127.0.0.1`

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

Þegar `--s3` er virkjað eru málpakkar hlaðnir upp á hlutgeymslu með [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) eftir innihaldshashi. `--suffix` ákveður hvort hlutur með framlengingu eða án framlengingar sé búinn til.
