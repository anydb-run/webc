# @webc.site/cli

`webc` käsureadurija tööriist, mis hõlmab komponentide raamistiku genereerimist, kuumkorrigeerimise silumist, kaheastmelist iseseisvate veebikomponentide ehitamist, Git-ile ja suhtelistele sümboolsetele lingidele toetuvate komponentide sünkroniseerimist, mitmekeelse tõlke kompileerimist ning staatiliste esitlemisvõrgulehtede ehitamist.

Koostamisskript kasutab saidi liidese kaudu `@webc.site/site`. Projekti kontrollkonfiguratsioon imporditakse `@webc.site/cli/knip.js`-ist.

## Paigaldamine

Paigaldage globaalne käsureatööriist (esmalt tuleb paigaldada [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Kasutamine

Looge ja eelvaadake ühte komponenti või täielikku näidusportaali:

```sh
# Genereeri komponent, stiil, sõnastikupunktid ja demo-mall asukohas ui/Alert
webc new Alert

# Käivitage kogu teegi näidusportaali arendusteenus
webc dev

# Käivita ühe komponendi silumisserver
webc dev Copy
```

Kaheastmeline iseseisvate komponentide ehitamine või sümboolse lingiga komponentide sünkroniseerimine vanemkausta `webc` hoiust.

```sh
# Esimene samm: kompileeri ui/ allalaaditavateks komponentideks (dist/dl), mis on loetavad, kasutavad suhtelisi teid ja säilitavad vajalikud välised sõltuvused
webc dl

# Teine samm: genereerige dist/dl'ist tihendatud ja veebis URL-i kaudu imporditav väljand CDN/npm avaldamiseks (dist/pub)
webc pub

# Kloonige või uuendage vanemkausta ../webc, skannige projekti viited ning looge komponentidele ja nende transitiivsetele sõltuvustele sümboolsed lingid ext/webc-kausta
webc add

# Looge sümboolsed lingid täpsustatud komponentidele või jätke git pull vahele, kasutades lokaalset hoiust
webc add Copy --no-pull
```

Tõlgi ja ehi esitlusvaba veebisait või keelepakett:

```sh
# Kontrollige .nt süntaksit ja täitke @i18n.site/sdk abil inkrementaalne tõlge
webc tran

# Tõlgi keelepakett ainult kausta dist/i18n
webc i18n

# Koosta ja eelvaata staatilist saidi
webc site --preview
```

## Käsurea parameetrid

### Loo saidi

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Seosta kohaliku tööriistakomplektiga parameetriga `--local /path/to/webc`. Komponendid luuakse samast lähtekoodist pehmete linkidena; võrguühenduseta korral käivita `bun run add --no-pull`. Kui on vaja komponentide loendit ja üksikasjalikke lehekülgi, lisa parameetrile `--pages` väärtus `ui`. Uued komponendid on vaikimisi mustandid; neid saab esialgu testida käsuga `webc dev Alert`.

### `new <name>`

Esmaspärane täht määrab scaffoldi tüübi. Olemasolevaid kaustu ei kirjuta üle.

- `webc new motionCurve` kasutab camelCase-nimetust, genereerib puhtalt skriptipõhise sissepääsu `_.js` ja hilisemale avaldamisele jäetud `i18n/<from>/README.md`.
- `webc new Alert` kasutab PascalCase-nimetust, genereerib komponendi sissepääsu, stiilid, selgitava dokumentatsiooni, komponendi sissekirje ja iseseiseva demo.

- `<name>`: kohustuslik positsiooniline parameeter, komponendi nimi
- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--from`：lähtekeel; vaikimisi kasutatakse saidi `from` väärtust, kui see pole konfigureeritud, kasutatakse `zh`
- `--cat` kirjutab faili `site/compGroup.js` klassifikatsiooninime. Vaikearvamusena kuuluvad väikese kameelitähega tööriistad kategooriasse `cat_js` ja suure kameelitähega komponendid kategooriasse `cat_ui`. `.api` adapterid järgivad samanimelist komponenti.

### `check`

`webc check` ja kommitihook jagavad stiiliühikute, koodistandardite, komponentide sõltuvuste, sümboolselingide ja Knip'i kontrolli. Komponentide esitlusveeb kontrollib, kas avalikud komponendid ja nende näidised sõltuvad kavanditest. Nii komponentide loomisel kui ka kontrollimisel loetakse failist `site/compGroup.js` massiivi `GROUP_LI`; kommenteeringutes esinevad nimed ei loeta registreerimiseks.

- `import-cycle` loetleb staatiliste impordite ja taasesituste tekitatud tsüklid. Dünaamilised impordid, `require`-kutsed ning algteksti või aadressi järgi laaditud ressursid ei kuulu kontrolli alla.
- `import-layer` märgib kihtidevahelisi viideteid. Komponendid ei või viidata saidile, serveriosale ega ehitustööriistadele; sait ei või otse viidata serveriosale; tööriistakogud ei või viidata saidi projektile ega serveriosale. Need piirangud kehtivad ka dünaamiliste impordite puhul.

Projekti juurkataloogi `knip.config.js` importib jagatud konfiguratsiooni `@webc.site/cli/knip.js`-st. `siteKnip(import.meta.dirname)` registreerib tegelikult olemasolevad koostamise sisendpunktid ja marsruudiga aktiveeritud vaated. Knip tuvastab testid `package.json`-i `bun test` käsu kaudu. Komponentide kuvamise lubamise järel loetakse komponendid ja nende esitluspunktid eraldi mooduliteks. Abifunktsioonidel peab endiselt olema tegelikke kutte.

### `dev [comp]`

Käivita üksiku komponendi isoleeritud testimise või esitlussaidi arendusserver. Kui `--from` pole antud, kasutatakse saidi lähtekoodi keelt; iseseisvate komponentide teekides on vaikimisi `zh`.

- `[comp]`: valikuline komponendi nimi; jätmata ära käivitatakse kogu portaali esitlus teenus
- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--site-dir`: näidusportaali lähtekoodi kataloog, vaikimisi `site`
- `--conf, -c`: veebisaidi konfigureerimise faili asukoht, vaikimisi loeb `<site-dir>/site.nt`
- `--from`：lähtekeel; vaikimisi kasutatakse saidi `from` väärtust, kui see pole konfigureeritud, kasutatakse `zh`
- `--port`: veebi silumisport, vaikimisi `3000`
- `--host`: kuulata hosti aadress, vaikimisi `127.0.0.1`

### `dl`

Avaldamisolekut määratakse lähtekoodi keele faili `i18n/<from>/README.md` põhjal. `publish: false` komponent ei sisallu allalaadimispakki. Kui avalik komponent sõltub otseselt või kaudselt mustandist, annab käsk enne väljundkataloogi puhastamist vea ja loetleb sõltuvuste ahela.

Kompileeri avaldatavad komponendid loetavateks, vajalikke väliseid sõltuvusi säilitavateks iseseisevateks ESM-kataloogideks (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, jagatud käituskonverents `_/` ja `manifest.json`).

- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--from`：lähtekeel; vaikimisi kasutatakse saidi `from` väärtust, kui see pole konfigureeritud, kasutatakse `zh`
- `--out`: väljundkataloog, vaikimisi `dist/dl`
- `--tran`: täitke enne koostamist `tran` inkrementaalne tõlge, vaikimisi `false`

### `pub`

Loe allalaadimispakki failinimedega ja kokkuvõtetega vastavalt `dl/manifest.json`-ile, eirates kõiki nimekirjast väljaspool asuvaid faile. Puuduvate failide, kehtetute teede või kokkuvõtete mittesobimise korral lõpetatakse. Loo kahe taseme avaldamispakk, mille juurkataloog sisaldab tihendatud `<Comp>.js`-faile (sisemine CSS, dedupeeritud ja jaotatud `svg/<hash>.js`, ühe komponendi kataloog `i18n/<Comp>/<lang>.js`) ning alamkataloogi `dl/`.

- `--dl`: esimese koostamissammu tulemuste kataloog, vaikimisi `dist/dl`
- `--out`: avaldamispaketi väljundkataloog, vaikimisi `dist/pub`
- `--name`: genereeritava `package.json` paketi nimi, vaikimisi `@webc.site/ui`
- `--ver`: määrake paketi versiooninumber; jätmata ära loetakse praeguse töökataloogi `package.json` või kasutatakse tagasivaikimist `0.1.0`

### `add [comp..]`

Kloonib või tõmbab kiirendusega `webc` repo automaatselt võrguprojekti vanemkataloogi (vaikimisi `../webc`), skaneerib projekti lähtekoodi, konfigureeritud stiile ja aktiveeritud sisseehitatud vaateid ning loob vajalikud komponendid koos nende transitiivsete sõltuvustega suhtelistel teedega sümbollingid `site.nt`-i `ext`-kataloogi. Sümbollinkide puhastamisel kasutatakse sama sisendpunktide komplekti. Kui tööruumis on kommitimata muudatusi, jäetakse tõmbamine vahele. Tõmbamise ebaõnnestumisel esitatakse viga; kohaliku koopia selgeks valimiseks võib kasutada lippu `--no-pull`.

- `[comp..]`: valikuline asendiparameeter; jätmisel skannitakse projekti viited automaatselt, määratlemisel loonakse sümboolsed lingid antud komponentide ja nende transitiivsete sõltuvuste põhjal
- `--ext, --out`：sihtkataloog; asendab saidi `ext`, kui see pole konfigureeritud, kasutatakse `ext/webc`
- `--from`: määratleb lokaalse `ui` kausta otse, vahelejättes `git clone` ja `git pull`
- `--repo`: Git hoiu aadress, mida kasutatakse `webc` kloonimisel, vaikimisi `https://atomgit.com/anydb/webc.git`
- `--site-dir`: sisseehitatud vaadete skannimiseks kasutatav saidi konfiguratsioon ja sisepunkt, vaikimisi `site`
- `--pull` / `--no-pull`: kas käivitada `git pull`, kui vanemkauses on juba `webc` hoiu, vaikimisi `true`
- `--list`: loetleb sümboolselt lingitud komponendid ja nende oleku
- `--check`: kontrollib, kas esineb kuhjendatud, vigased või konflikti sümboolsed lingid; erandil väljub mittenullisega olekukoodiga
- `--prune`: puhastab sümboolsed lingid, mida projekti allikas või transitiivsed sõltuvused enam ei viita

Mitmekeelsed komponendid sõltuvad suhtelise sisseviigi kaudu `$i18n/_.js`-ist. `webc dl` kompileerib komponendi sisepunkti, sisepunkti viidatud JS abimoodulid ja `default.js`-is asuva `$i18n` makro. `webc add` seob seda moodulit ja selle transitiivseid sõltuvusi automaatselt; eraldi seose loomiseks kasutage `webc add '$i18n'`, CDNi avaldamisel vastab see `$i18n.js`.

### `site [mode]`

Ehitusrežiimi valimine: `webc site app`, `webc site page` või `webc site s3`. Jätmisel ehitatakse `page`. Repoos saab `webc site` asendada `bun site`-ga.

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

- `app` sobib mobiilsete WebView-de jaoks. Sissemarsruut on kujul `#/zh/doc/dev`. Leheandmed, demod, terminid ja koodi sõltuvused pakitakse üheks JS-failiks. Stiilid on sisseehitatud pakku, kasutades süsteemifonte. Äriinterfeiise pakub endiselt rakendus.
- `page` paigutab kogu kausta `page/` saidi juurkataloogi. Server peab teed `/zh/doc/dev` kaardistama failile `/zh/doc/dev.html`. Saidisisene ümbersuunamine koormab JSON-i vajaduse korral. Säilitatakse 404-leht, RSS, saidiplaan ja ikoonid. `/c/` komponentside pakku genereeritakse ainult siis, kui komponentside kuvamine on lubatud ja olemas on avaldatavad komponendid.
- `s3` ehitatakse ainult mällu. Ressursi domeen pakub hash-ressursse ja `<hash>.md` sisu, põhisait pakub veebilehti, indekseid ja saidikaarte. Ressursi domeen peab lubama põhisaial ristdomeenilist lugemist. Avalehel kasutatakse faili `index.html`, teistel lehtedel aga otse objektivõtmeid nagu `zh`, `zh/doc/dev`. Vanad lingid `/zh/` suunatakse 301-ga aadressile `/zh`, säilitades päringuparameetrid.

Mõlemad veebirežiimid avaldavad saidi juurkataloogis failid [llms.txt](https://llmstxt.org/) ja `sitemap.xml`. Mudel valib keele failist `/llms.txt` ning otsib vastava Markdown'i põhiteksti failist `/zh/llms.txt`. Otsingumootorile piisab faili `/sitemap.xml` esitamisest, mis loetleb iga keele gzip'i jaotised. `page` põhiteksti aadress on kujul `/zh/doc/dev.md` ning `s3` põhiteksti aadress koosneb `s3.prefix`-ist ja failinimest. Veenduge, et põhiteksti saab avalikult lugeda.

Kirjutage avaldamise seaded faili `site/site.nt`, kus `url` kasutatakse kanoniliste aadresside ja indeksi absoluutsete viidete loomiseks.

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

- `out` määrab `page` ja `app` väljundite juurkataloogi. `from` määrab lehtede skaneerimisel ja tõlkmisel kasutatava lähtekeele.
- `lang.default` on keel, mida kasutatakse, kui külastaja keel ei kattu, vaikselt `en`, peab olema keel, mida veebisait toetab; `lang.order` määrab keelemenu prioriteetjärjekorra.
- Kui avaldatud lehtede tõlge puudub, on tühi või on märgitud mustandina, loetleb ehitus korraga kõik puuduvad positsioonid ja säilitab eelmise avaldamise katalogu.
- `page.prefix` määrab ressursi asukoha, vaikimisi `/a/`. Muutes `/static/`-iks kirjutatakse ressursid samuti katalogisse `page/static/`.
- `s3.prefix` – sisestage eraldiseisev ressursidomeen ja asukoht. Asendage näitedomeen enne avaldamist. `s3.extensionless` väärtusega `false` säilitatakse failide algne laiend.
- `page`-iga saab määrata `cdn_out` eraldi ressurside väljundkataloogiks. Väljundkataloog lahendatakse töökataloogi suhtes. Kasutage pühendatud kataloogi, sest edukal koostamisel asendatakse see tervikuna.
- Ülemisel tasemel määratud `tran: true` käivitab kohaliku ehitamise eel järkjärgulise tõlge. S3-režiim loeb ainult olemasolevaid tõlkeid.

`publish.js` ja `site.nt` asuvad samas kausas, neid laaditakse kokkupakkimisel. Allpool toodud näide pakib Page sõltuvused ja lubab S3-l laadida jsDelivrilt määratud versiooni `lang`. Kui Page kasutab samuti sama kaardistamist, lisage eksporti objektis `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap`-i võtmed võivad täpselt sobitada mooduleid või kasutada lõpus `/`-ga pakendieelliitu, et sobitada alamraasusid. Eellii kaardistuse väärtus peab samuti lõppema `/`-ga. Kaardistuse määramata jätmisel pakitakse kohalikud sõltuvused. App pakib sõltuvusi alati.
- `publish.js`-is on määratud `s3.publish(assets, pages)`. Ehitaja kogub mälus täieliku loendi ja ootab avaldamise tagasisõna lõpetamist. Mõlemad objektigrupid kasutavad võtmena pöörded ja väärtuseks `[Buffer, MIME tüüp]`. Kui tagasisõna pole konfigureeritud, toimub ainult ehitamine.
- S3 genereerib ja komprimeerib HTMLi keelte kaupa. Lehed laadivad kinnitatud `/B.js` kaudu stiilid, importide kaardid ja äriskriptid. Mitmekeelsed lingid kirjutatakse saidikaardile.
- Publitamisel seadke `Content-Type` objekti tüübi järgi. Laadige esmalt üles murdresurssid. Esimese ühendamise korral kirjutage esmalt `B.js`, seejärgi tavalised lehed ja algüheleht. Järgmistel publikatsioonidel lülitage `B.js` algühelehe järel. Määrake `/B.js`-ile `Cache-Control: no-store` ning laske CDN-l ja teenuse töölistel kassett vältida.
- `webc site s3 --preview` pakub lehti ja staatilisi ressursse otse mälust, vahelejättes avaldamise tagasisõna. Juurtee välja, suunatakse kaldjoonega lõppevad aadressid 301 suunamisega vasta aadressile ilma lõppkaldjoonega, säilitades päringu parameetrid.
- Ressursinimi tuleneb lõppsisu hashist. Ehitaja töötleb esmalt viidatud faile, seejärel kirjutab viited ümber ja arvutab ülemiste failide hashi. Kui blokid moodustavad tsüklit, ehitamine ebaõnnestub ja loetletakse viidete ahel.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` või `-c` määrab saidikonfiguratsiooni; vaikimisi loeb `site/site.nt`.
- `--preview` käivitab ehitamise järgselt eelvaatesa; kuulda aadress määratakse `preview.host` ja `preview.port` abil.

### `i18n`

Ametlik koostamine filtreerib lähtekeele kirjelduse põhjal kohalikud ja välised komponendid ning projekti juurkataloogi skaneerimisel jäetakse mustandid samuti välja. Mustandite kataloogi selge määramine põhjustab vea. Arendussõnastik võib sisaldada mustandeid, kuid neid ei saa üles laadida. Käsu väljundi keele ja failinimede vastavus.

- `--dir`: skaneeritavate kataloogide massiiv, vaikimisi `['ui']`
- `--from`：lähtekeel; vaikimisi kasutatakse saidi `from` väärtust, kui see pole konfigureeritud, kasutatakse `zh`
- `--mode`：kompileerimisrežiim; toetatud on `prod`, `comp` ja `dev`, vaikimisi on `prod`
- `--suffix`: tootmispaketi failinime lõpp; tühja stringi korral väljundatakse pelgalt hashinimi, vaikimisi `.js`
- `--out` kohalik väljundkataloog, arendusrežiimis on vaikimisi `.cache/i18n`, teistes režiimides `dist/i18n`
- `--s3`: laadige tootmise keelepakid objektsalvestusse ja kirjutage tagastatud link `lang_map`-i, vaikimisi `false`
- `--tran`: kutsuge enne kompileerimist `tran` sõnavara tõlget, vaikimisi `false`
- `--include-demo`: kas kaasata `demo` kataloogi sõnavara, vaikimisi `false`

### `tran`

Kontrollige esmalt [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) abil ühekihilise `.nt` süntaksit ja interpoleerimismuutujaid ning seejärel kutsuge esile [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) sõnavara ja dokumentatsiooni tõlkimiseks.

- `--dir`: tõlgitavate kataloogide massiiv; kui see on tühi ja olemas on `i18n.nt`, täidetakse ülesanne konfigureerimisfaili reeglite kohaselt
- `-c, --conf`: määrake ülesande konfigureerimisfaili tee
- `--from`: lähtekeele kood, vaikimisi `zh`
- `-t, --to`: määrake sihtkeelte koodide massiiv; toetab komaga eraldatud nimekirja või korduvaid parameetreid
- `--api-conf`: mudeli liidese konfigureerimisfaili tee (vaikimisi loetakse `I18N_API_CONF` või süsteemikonfiguratsiooni kataloog `i18n.site/api.nt`)
- `-j, --jobs`: globaalne tõlkimise paralleelsuse ülempiir
- `--theirs`: Git'i konflikti märgiste esinemisel eelistage liitmise poolt, vaikimisi `false`
- `--purge`: tühjendage sihtkataloogi tõlkevahemälu ja lõpetage ilma tõlkelinklust taotlemata, vaikimisi `false`
- `--check`: täitke enne tõlkimist `.nt` struktuurikontrolli; seda saab vahele jätta `--no-check` abil, vaikimisi `true`
- `--plain`: sundib tõlkimise edenemise väljastamise realiti, vaikimisi värskendatakse terminalis edenemisriba automaatselt, vaikimisi `false`
- `--quiet`: keelab reaalajas tõlkimise edenemise väljundist, vaikimisi `false`
- `--retry`：osaliste failide tõrgete korral automaatse täiendava tõrgete korral automaatse taaskatse katsete arv, vaikimisi `3`

## Konfigureerimisfailid

### Tõlkeülesande konfiguratsioon `i18n.nt`

Kui käivitatakse `webc tran` ja `--dir` pole määratud, otsitakse töökataloogist `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: skaneeritava `i18n` kataloogi tee või märgimuster
- `from`: lähtekeele kood
- `to`: sihtkeelte koodide loend; jätmata ära tõlgitakse kõik toetatud keeled

Mudeli liidese konfigureerimisfail `api.nt`, terminoloogiaraamat `i18n.term.nt` ja tõlkevahemälu mehhanism haldab ühtselt [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Objektsalvestuse üleslaadimise keskkonnaparameetrid

`webc i18n --s3` käivitamisel laaditakse [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) abil keelepakk sisu hashi järgi üles; `--suffix` määrab, kas kirjutatakse laiendiga või laiendita objekt.
