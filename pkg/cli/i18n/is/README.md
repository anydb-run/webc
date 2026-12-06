# @webc.site/cli

`webc` er skipanalínutæki sem sér um grindarsmiði íhluta, heita uppfærslu og gallaferla, tvískrefa smíði sjálfstæðra vefíhluta, niðurhal og uppsetningu íhluta án npm, þýðingu og safnunar fjölmála og framleiðslupökkun vef- og Lynx-útafna.

Hver undirmagnun er jafnframt útflutt sem eining eftir slóð og má kalla forritlega í Node- eða Bun-skriptum.

## Uppsetning

Setja upp skipanalínutækið í heild (þarf fyrst að setja upp [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Notkun

Búa til og forskoða einn íhlut eða heila sýningarsíðu:

```sh
# Búa til íhlut, stíla, orðalög og sýnishornssniðmát undir ui/Alert
webc new Alert

# Ræsa þróunarsvörvun fyrir heila sýningarsafnið
webc dev

# Ræsa gallaferlasvörvun fyrir einn íhlut ásamt Lynx-bundlaþjónustu og skjáborðsíbúð
webc dev Copy --lynx --desktop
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
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Þýða og smíða heila síðu eða tvíendraforrit:

```sh
# Staðfesta .nt-málfræði og framkvæma aukningarþýðingu með @i18n.site/sdk
webc tran

# Safna aðeins tvíendra málpökkum í dist/i18n
webc i18n --target all

# Safna málpökkum og smíða framleiðsluútafni fyrir vef og Lynx
webc build --target all

# Smíða sjálfstæða sýningarsíðu (útflýta /c/ netíhlutapakka jafnframt) og ræsa staðbundna sýningarsvörvun
webc site --preview
```

## Skipanalínustiklar

### `new <name>`

Búa til grind fyrir hreint fallbundinn íhlut í tiltekinni íhlutamöppu.

- `<name>`: Skyldur staðarstikill, nafn íhlutar
- `--ui-dir`: Rót íhlutasafns, sjálfgefið `ui`
- `--from`: Upprunamálskóði, sjálfgefið `zh`

### `dev [comp]`

Ræsa þróunarsvörvun fyrir einn íhlut eða heila sýningarsíðu.

- `[comp]`: Valfrjálegt íhlutanafn; ef sleppt er er sýningarsvörvun heildarsíðunnar ræst
- `--ui-dir`: Rót íhlutasafns, sjálfgefið `ui`
- `--from`: Upprunamálskóði, sjálfgefið `zh`
- `--port`: Vefgallaflærsluport, sjálfgefið `3000` (Lynx-þjónustan notar `port + 1`)
- `--host`: Netfang sem hlustað er á, sjálfgefið `127.0.0.1`
- `--lynx`: Ræsa jafnframt Lynx-söfnunarþróunarsvörvun og sjálfvirka endurnýjunarrás `/_webc_reload`, sjálfgefið `false`
- `--desktop`: Virkja Lynx-gallaferla og ræsa skjáborðshýsillinn `desktop/lynxtron`, sjálfgefið `false`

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
- `--from`: Uppruni íhlutar; styður npm-pakkaheiti, staðbundna möppu eða fjarlægja HTTP-slóð, sjálfgefið `@webc.site/ui`
- `-o, --out`: Áfangamappa fyrir skrif, sjálfgefið `src/ui`
- `--lang`: Listi yfir málsköð sem hlaðið er niður (upprunamálið er alltaf varðveitt; ef sleppt er eru öll tiltæk mál hlaðin niður)
- `--force`: Yfirskrifa staðbundið handbreytt efni þegar það er til staðar, sjálfgefið `false`

### `site`

Smíða birtanlega kyrrstæða sýningarsíðu fyrir íhluti sem gefur út JSON-lista yfir íhluti og Markdown-skjöl fyrir hvert mál og festir sjálfstæða útgáfupakka undir `/c/` (þar á meðal `/c/dl/`).

- `--ui-dir`: Rót íhlutasafns, sjálfgefið `ui`
- `--site-dir`: Kóðamappa sýningarsíðunnar, sjálfgefið `site`
- `--from`: Upprunamálskóði, sjálfgefið `zh`
- `--out`: Úttaksmappa, sjálfgefið `dist/site`
- `--suffix`: Eftirlit fyrir framlengingu málpakkskrár með innihaldshashi, sjálfgefið `.js`
- `--s3`: Hlaða framleiðslumálpökkum upp á hlutgeymslu með [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), sjálfgefið `false`
- `--tran`: Framkvæma `tran`-aukningarþýðingu fyrir smíði, sjálfgefið `false`
- `--preview`: Ræsa staðbundna HTTP-sýningarsvörvun eftir smíði (með SPA-afturfalli), sjálfgefið `false`
- `--port`: Staðbundið sýningarsvörvunarport, sjálfgefið `4173`
- `--host`: Staðbundið sýningarnetfang, sjálfgefið `127.0.0.1`

### `i18n`

Skanna öll orðalög íhluta í möppunni og safna málpökkum annaðhvort sem íhlutaeiningum í þróunarástandi eða sem samantektum eftir innihaldshashi í framleiðsluástandi.

- `--dir`: Listi yfir möppur sem skannað er í, sjálfgefið `['ui']`
- `--from`: Upprunamálskóði sem gripið er til baka, sjálfgefið `zh`
- `--target`: Safnunarmarkmið; styður `web`, `lynx` eða `all`, sjálfgefið `web`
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

### `build`

Framkvæma safnun framleiðslumálpakka, skiptingu á `$i18n`-fjölmenningaformréttréum og tvíendra smíði með Rsbuild.

- `--entry`: Slóð að inngangsskrá; ef sleppt er er sjálfkrafa leitað að `demo/_.js` eða `_.js` í fyrsta íhlutnum
- `--dir`: Listi yfir möppur sem skannað er í orðalögum, sjálfgefið `['ui']`
- `--from`: Upprunamálskóði, sjálfgefið `zh`
- `--target`: Smíðamarkmið; styður `web`, `lynx` eða `all`, sjálfgefið `web`
- `--suffix`: Eftirlit fyrir framleiðslumálpakka, sjálfgefið `.js`
- `--out`: Rót úttaksmöppunnar, sjálfgefið `dist`
- `--s3`: Hlaða málpökkum upp á hlutgeymslu og setja netslóðirnar inn í inngangsstillingarnar, sjálfgefið `false`
- `--tran`: Framkvæma `tran` sjálfkrafa fyrir smíði, sjálfgefið `false`
- `--desktop`: Smíða Lynx-útafni jafnframt og afrita `main.lynx.bundle` yfir í `desktop/lynxtron`, sjálfgefið `false`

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
