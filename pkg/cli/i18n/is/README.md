# @webc.site/cli

`webc` skipulagslínu tól, sem ber ábyrgð á stillingsgrindgerð gírna, háttíma uppfærslu og afgerð, tveggja skrefa byggingu sjálfstæðra vefgírna, samstillingu gírna byggt á Git og hlutstækjum, fleirtungumála þýðingu og öryggishátta vefsíðugerð.

Byggingarskrið nota vefvæðismót `@webc.site/site`. Greiningarskipanir verkefnsins eru innleiddar frá `@webc.site/cli/knip.js`.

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

Tveggja skrefa bygging sjálfstæðra gírna, eða samstilling hlutstækkt gírna úr `webc` gagnagrunni í foreldrakrófunni.

```sh
# Fyrsta skref: Túlka ui/ í niðurhalanlega eininga með lesanlegri frummynd, hlutdrægum slóðum og nauðsynlegum ytri skýldum (dist/dl)
webc dl

# Annað skrefið: Búa til þjappað útafni frá dist/dl fyrir CDN/npm-útgáfu með URL-innleiðslu á netinu (dist/pub)
webc pub

# Klóna eða uppfæra ../webc í foreldrakrófunni, skanna ívísunir í vefmáli og setja gírni og aðgangaþurfi sem hlutstækki í ext/webc
webc add

# Setta tiltekna gírni sem hlutstækki, eða sleppa git pull og endurnýta staðlaða gagnagrunn
webc add Copy --no-pull
```

Þýddu og smíðaðu kynningarsíðu eða málpakka:

```sh
# Staðfesta .nt-málfræði og framkvæma aukningarþýðingu með @i18n.site/sdk
webc tran

# Þýða aðeins málauðlitið yfir í dist/i18n
webc i18n

# Bygga og skoða stillta vefvæðið
webc site --preview
```

## Skipanalínustiklar

### Búa til vefvæði

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Notaðu `--local /path/to/webc` til að tengja staðbundinn pakka. Einingsfrummynd er hleiptengd frá sömu frummynd; án netstengingar keyrðu `bun run add --no-pull`. Bættu `ui` í `--pages` ef yfirsýn yfir einingar og yfirsýnarsíður eru þarfnar. Nýjar einingar eru frumklóskiti sjálfkrafa; mæget fyrst prófa með `webc dev Alert`.

### `new <name>`

Fyrsti stafur ákveður skaffoldsgerð. Stofnaðir skráflokkar verða ekki yfirskrifuðir.

- `webc new motionCurve` notar lágstafanefningu, býr til hreina skrárrót `_.js` og gegna útgöfu `i18n/<from>/README.md`.
- `webc new Alert` notar hástaffanefningu, býr til íhlutainngang, stíl, lýsiskjal, íhlutaorð og sjálfstætt sýnidæmi.

- `<name>`: Skyldur staðarstikill, nafn íhlutar
- `--ui-dir`: Rót íhlutasafns, sjálfgefið `ui`
- `--from`: Upprunamál; sjálfgefið notar `from`-gildið á síðunni, ef ekki stillt er `zh` notað.
- `--cat`: Skrifa flokkunarnafn í `site/compGroup.js`. Sem sjálfgefið erð verkfæri með lágum hástöfum flokkuð í `cat_js` og íhlutir með háum hástöfum í `cat_ui`. `.api`-aðlögunarfleti fylgja íhlutum með sama nafni.

### `check`

`webc check` og innsendingarhakki nota sameiginlegar athuganir á stíleinheimum, kóðastaðli, íhlutafyrirbærum, mjúkum tengum og Knip. Síðan með íhlutasýningum athugar hvort opinberir íhlutir og sýningar þeirra séu háðar drögum. Bæði við stofnun og athugun íhluta er lesið úr `GROUP_LI`-fylkinu í `site/compGroup.js`; nöfn í athugasemdum teljast ekki skráð.

- `import-cycle` listar lokuðu lykkjurnar sem myndast af kyrrum innflutningum og endurútflutningum. Dýnamískir innflutningar, `require`-kall og auðlindir sem lesnar eru eftir upprunalegu nafni eða slóð taka ekki þátt í matinu.
- `import-layer` vísar til tilvísana milli laga. Íhlutir mega ekki vísa til síðunnar, bakhliðarinnar eða byggitækja; síðan má ekki vísa beint til bakhliðarinnar; verkfærasett mega ekki vísa til síðuverkefnis eða bakhliðarinnar. Dýnamískir innflutningar fylgja einnig þessum mörkum.

`knip.config.js` í rót verkefnisins innleiddar sameiginlegar stillingar úr `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` skráir þau byggingarvæðisgildi sem eru raunverulega til staðar og sýnileika sem virkjaðir eru með leiðum. Knip greinir prófanir út frá `bun test` í `package.json`. Aðeins eftir að sýningu íhluta hefur verið virkjað eru íhlutirnir og sýningargildin skráð sem sjálfstæðar einingar. Hjálparföll þurfa enn að hafa raunverulegan kallaanda.

### `dev [comp]`

Vekja einingsprófun í einangruðu umhverfi eða þróunarsérver einingsyrðivasír. Ef `--from` er ekki skilað, er vefvæðismálspróma notað; sjálfstæður einingspakki notar `zh` sjálfkrafa.

- `[comp]`: Valfrjálegt íhlutanafn; ef sleppt er er sýningarsvörvun heildarsíðunnar ræst
- `--ui-dir`: Rót íhlutasafns, sjálfgefið `ui`
- `--site-dir`: Kóðamappa sýningarsíðunnar, sjálfgefið `site`
- `--conf, -c`: Slóð að stillingarskrá síðunnar; sjálfgefið er að lesa `<site-dir>/site.nt`
- `--from`: Upprunamál; sjálfgefið notar `from`-gildið á síðunni, ef ekki stillt er `zh` notað.
- `--port`: vevjavilluleitahlið, sjálfgefið `3000`
- `--host`: Netfang sem hlustað er á, sjálfgefið `127.0.0.1`

### `dl`

Útgefsstaða er ákveðin út frá `i18n/<from>/README.md` í máli. Einingar með `publish: false` fara ekki í niðurstöðupakka. Ef opnber eining er beint eða óbeint háð frumklóskum, skilgreinir skipan villa áður en úttak er hreinsað og sýnir háðakett.

Túlka úthæfanlegar einingar í lesanlegan, sjálfstæðan ESM-mótskrá með nauðsynlegum ytri skýldum (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, samningur `_/` og `manifest.json`).

- `--ui-dir`: Rót íhlutasafns, sjálfgefið `ui`
- `--from`: Upprunamál; sjálfgefið notar `from`-gildið á síðunni, ef ekki stillt er `zh` notað.
- `--out`: Úttaksmappa, sjálfgefið `dist/dl`
- `--tran`: Framkvæma `tran`-aukningarþýðingu fyrir smíði, sjálfgefið `false`

### `pub`

Lesa niðurstöðupakka samkvæmt skránasem og prófunum í `dl/manifest.json`; skrár sem eru ekki í yfirlitinu eru hunsaðar. Hætta við ef skrá vantar, slóð er ógild eða próf passar ekki. Búa tvístaða útgefinni pakka með þjöppuðum `<Comp>.js` (innfelldum CSS, aðskildum `svg/<hash>.js` skráðum án endurtaka, einingarskrá `i18n/<Comp>/<lang>.js`) í rót og `dl/` undirmótskrá.

- `--dl`: Úttaksmappa fyrsta smíðaskrefsins, sjálfgefið `dist/dl`
- `--out`: Úttaksmappa útgáfupakksins, sjálfgefið `dist/pub`
- `--name`: Nafn á `package.json`-pakka sem bær er búinn til, sjálfgefið `@webc.site/ui`
- `--ver`: Tiltekið útgáfunúmer pakksins; ef sleppt er er `package.json` í núverandi vinnslumöppu lesið eða `0.1.0` notað sem varnir

### `add [comp..]`

Í yfirfjölder hýsisverkefnisins er sjálfkrafa klónað eða í gegnum endurnýjun (fast-forward) sótt `webc`-gagnagrunnurinn (sjálfgefið `../webc`). Leitað er í frumkóða verkefnisins, stilltum stílum og virkjuðum innbyggðum sýnileikum, og nauðsynlegir íhlutir samtals og undirfyrirtæki þeirra eru tengd með mjúkum tengingum (afstæðar slóðir) í `ext`-möppu `site.nt`. Þegar mjúkum tengingum er hreinsað er sömu inngangsgildum beitt. Ef óskráðar breytingar eru í vinnusvæðinu er sækningu sleppt. Ef sækning mistekst birtist villuskilaboð; mætti nota `--no-pull` til að velja skýrt staðbundið eintak.

- `[comp..]`: valfrír stillaargild; þegar sleppt er skannað sjálfkrafa ívísunir í vefmáli, þegar tiltekið er sett upp hlutstækki fyrir tilgreind gírni og aðgangaþurfi
- `--ext, --out`: Markmappa; yfirskrifar `ext`-gildið á síðunni, ef ekki stillt er `ext/webc` notað.
- `--from`: tilgreina beint staðlaða `ui` krófu, sleppa `git clone` og `git pull`
- `--repo`: Git vefur sem notaður er við klóningu á `webc`, sjálfgefinn `https://atomgit.com/anydb/webc.git`
- `--site-dir`: krófu og upphafskrá vefsíðustillingar sem skannað er til að finna virkjaðar innbyggðar séur, sjálfgefin `site`
- `--pull` / `--no-pull`: hvort `git pull` skuli framkvæmst þegar `webc` gagnagrunnur er til í foreldrakrófunni, sjálfgefinn `true`
- `--list`: listi upp hlutstækkt gírni og stöðu þeirra
- `--check`: sannreyna hvort hlutstækki séu laus, rang eða ósammælin; úr með ónúll ástandskóða við óeðlilega
- `--prune`: hreinsa hlutstækki sem ekki eru lengur vildir frá forritaskóða eða aðgangaþurfa

Fleirtungumála gírni treysta á hlutstækki innflutningi `$i18n/_.js`. `webc dl` þýðir upphafspunkt gírna, hjálparskrýningar í JS sem innfluttir eru frá upphafi, og `$i18n` stórfæri í `default.js`. `webc add` tengir sjálfkrafa þessa einingu og aðgangaþurfi; við einingarleg tengingu nota `webc add '$i18n'`, eftir útgáfu á CDN samsvarar `$i18n.js`.

### `site [mode]`

Veldu smíðarstillingu með `webc site app`, `webc site page` eða `webc site s3`. Ef ekkert er tilgreint er smíðað í `page`-stillingu. Innan geymslunnar má nota `bun site` í stað `webc site`.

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

- `app` hentar fyrir WebView á farsímum. Inngangurinn notar slóðir á forminu `#/zh/doc/dev`. Síðugögn, sýnishorn, orðaskrár og kóðaháð eru öll tekin með í eina JS-skrá. Stíllinn er innbyggður í pakkan og kerfissniðrit eru notuð. Viðskiptaviðmótin eru enn veitt af forritinu sjálfu.
- `page` leggur alla `page/` úr á rót vefvæðisins. Verfur þarf að sýna `/zh/doc/dev` sem `/zh/doc/dev.html`. Staðbundnar vísur hlaða JSON eftir þörf. Varðveita 404, RSS, vefskrá og tíkni. Einingarpakki í `/c/` er aðeins búið ef einingsyrðivasíða er virkuð og úthæfanlegar einingar eru til staðar.
- `s3` er aðeins byggt í minni. Auðlindalén býður upp á hash-aðar auðlindir og `<hash>.md` meginmál; aðalvefurinn býður upp á vefsíður, atriðaskrá og vefkort. Auðlindalén þarf að leyfa aðalvefnum að lesa milli uppruna. Forsíðan notar `index.html`, aðrar síður nota beint hlutlykla eins og `zh`, `zh/doc/dev`. Gömlu tenglarnir `/zh/` vísa með 301 yfir á `/zh`, með fyrirspurnarbreytum varðveittum.

Báðir nethamir birta [llms.txt](https://llmstxt.org/) og `sitemap.xml` í rót vefsvæðisins. Líkanið velur tungumál út frá `/llms.txt` og leitar síðan að samsvarandi Markdown-innihaldi í `/zh/llms.txt`. Leitarvél þarf aðeins að senda inn `/sitemap.xml` sem felur í sér gzip-skiptu hluta fyrir hvert tungumál. Slóð að innhaldi `page` er á forminu `/zh/doc/dev.md` en slóð að innhaldi `s3` samanstendur af `s3.prefix` og skráarheiti. Tryggðu að innihaldið sé aðgengilegt almannaröð.

Útgáfusetting er skrifuð í `site/site.nt`, þar sem `url` er notað til að mynda staðlaðar óskilaboðir og algildar hlekkir í vísendaskrá.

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

- `out` skilgreinir úttaka rotkatalog `page` og `app`. `from` skilgreinir frumtungu sem notuð er við rannsókn vefsíða og þýðingu.
- `lang.default` er tungumálið sem er notað þegar tungumál gestsins passar ekki við, sjálfgefið er `en`, og verður að vera tungumál sem vefsíðan styður; `lang.order` tilgreinir forgangsröð tungumálavalmyndarinnar.
- Ef þýðing útgefinnar blaðsýr er vansköpuð, tóm eða merkt sem frumútgáfa, leggur byggingin fram lista yfir allan vanskild hluta í einu og varðveitir síðasta útgáfuskráarsafn.
- `page.prefix` tilgreinir auðlindaslóðina, sem er sem stendur `/a/`. Ef hún er breytt í `/static/` verða auðlindirnar einnig skrifaðar í `page/static/`.
- `s3.prefix` skal innihalda sjálfstætt auðlindadómene og slóð. Skiptu um dæmisdómeneð fyrir birtingu. Ef `s3.extensionless` er stillt á `false` varðveitast upprunalegar skráarendingar allra skrágerða.
- `page` getur stillt `cdn_out` til að tilgreina sérstakan úttaksmótskrá fyrir vörur. Úttaksmótskrá er lesin miðað við vinnusvæðið. Notaðu sérhæfð mótskrá; eftir vel gangna byggingu er hún skipt út í heild.
- Að stilla `tran: true` í efsta lagnið gerir kleift að keyra skrefvirka þýðingu áður en staðbundin bygging. S3-háttur lasar eingangur nálfandi þýðingar.

`publish.js` og `site.nt` finnast í sömu skráasafni og eru hlaðnar inn við byggingu. Dæmið hér að neðan lætur Page pakka eftirfarandi inn og S3 hlaða ákveðinni útgáfu af `lang` frá jsDelivr. Ef Page notar einnig sama kortlag, bæta við `page: { importmap }` í útflutningshlutinn.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Lyklar í `importmap` geta samsvarað einingum nákvæmlega eða notað pakkaformæli sem endar á `/` til að samsvara undirslóðum. Gildi formælis kortunar verða einnig að enda á `/`. Ef engin kortun er tilgreind eru staðbundin háð pakkuð. App pakkar alltaf háð.
- Í `publish.js` stilltu `s3.publish(assets, pages)`. Smiðjurnar safna heildarlistanum í minninu og bíða eftir því að birtingarkallanum ljúki. Í báðum hlutunum eru slóðir lyklarnir og `[Buffer, MIME-gerð]` gildin. Ef ekkert birtingarkalla er stillt er aðeins byggt.
- S3 býr til og þjappar HTML eftir tungumáli. Síðurnar hlaða stílum, innflutningsvörpunum og viðskiptaskriftum í gegnum fasta `/B.js`. Tenglar á mörgum tungumálum eru skrifaðir í vefsvæðaskrá.
- Stilltu `Content-Type` eftir hlutgerð við útgefingu. Hlaðu inn hættuðum auðlindum fyrst. Við fyrstu tengingu, skrifaðu `B.js` fyrst, síðan venjulegar síður og forsíðuna. Í seinni útgefstum skiptu um `B.js` eftir forsíðuna. Stilltu `Cache-Control: no-store` fyrir `/B.js` og hleypðu CDN og þjónustuvinnslumann framhjá geymslunni.
- `webc site s3 --preview` veitir síður og kyrrstæðar auðlindir beint úr minninu og sleppur birtingarkallanum. Undanskilund rótarslóðarinnar vísa slóðir sem enda á skálinni með 301 á slóð án skálar, en fyrirspurnarhlutarnir eru varðveittir.
- Nafn auðlindarinnar byggist á hashgildi endanlegs efnisins. Smíðibúnaðurinn vinnur fyrst úr tilvísuðum skrár, endurskrifaðir síðan tilvísanir og reiknar hashgildi skrár á næsta stigi. Ef skipting í hluta myndar hring mistekst smíðin og tilvísunarkeðjan er kynnt.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` eða `-c` tilgreinir stillingarskrá vefsíðunnar; sem sjálfgefið er lesið `site/site.nt`.
- `--preview` ræður forskoðunarþjónu eftir smíði; aðgangsstöðin er ákvörðuð af `preview.host` og `preview.port`.

### `i18n`

Við formlegan byggingu eru staðbundnir og ytri íhlutir síaðir samkvæmt upplýsingum um upprunamálið; við leitar í rót verkefnisins eru drög einnig útilökkuð. Ef drögumöppu er tilgreint skýrt birtist villuskilaboð. Þróunarorðabók getur innihaldið drög, en má ekki hlaða þeim upp. Skipunin ber fram tungumáls- og skrárnafnamappann.

- `--dir`: Listi yfir möppur sem skannað er í, sjálfgefið `['ui']`
- `--from`: Upprunamál; sjálfgefið notar `from`-gildið á síðunni, ef ekki stillt er `zh` notað.
- `--mode`: Þýðingarstilling; styður `prod`, `comp` og `dev`, sjálfgefið er `prod`.
- `--suffix`: Eftirlit fyrir framlengingu framleiðslupakkskrár; ef sett er í tómt streng eru hreinn hash-nöfn gefin út, sjálfgefið `.js`
- `--out`: staðbundinn úttaksmótskrá, í þróunarskipan sjálfkrafa `.cache/i18n`, í öðrum skipum sjálfkrafa `dist/i18n`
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

Þegar `webc i18n --s3` er keyrt eru tungumálapakkar hlaðnir upp eftir hashgildi efnisins með [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). `--suffix` ákveður hvort hlutir séu skrifaðir með skráarendingu eða án hennar.
