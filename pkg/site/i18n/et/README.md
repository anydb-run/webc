# Veebisaidi ehitusliides

Ehitage Markdown-dokumendid ja komponentide näidised mitmekeelseks staatiliseks veebisaidiks või võrguühenduseta rakenduseks. Veebisait pakub eelrenderdatud lehekülgi, vajadusel laaditavaid interaktiivseid komponente, mudelitele loetavat dokumendiindeksit ja tihendatud saidikaarti.

Impordi pakist `@webc.site/site` meetod `init` ning edasta projekti juhtkataloog. Iga `init(cwd)` loob sõltumatu ülesande. Kutsu vajadusel meetodeid `setXxx` ja seejärel `await job.build()`. Vaikimisi loeb faili `site/site.nt`, ehitusrežiim on `page`. Kõik seadistamismeetodid tagasidavad praeguse ülesande, mistõttu on neid võimalik kutsuda keti kohta.

## Kasutamine

Demomaterjal pärineb failist [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Ehitab staatilise lehekvaadiga väljundi, ei teosta tõlkimist ega ajaloo kirjutamist
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Ülesande meetodid

### Sisend ja ehitusrežiim

- `init(cwd = process.cwd())` loob sõltumatu ehitusülesande.
- `setConf(path)` määrab saidi konfiguratsioonifaili; jätmata ära korral loeb `site/site.nt`.
- `setSiteDir(dir)` määrab saidikataloogi; vaikimisi on see `site`.
- `setUiDir(dir)` määrab komponentide kataloogi; vaikimisi `ui`.
- `setFromLang(lang)` määrab allikeele; jätmata ära korral kasutatakse konfiguratsiooni väärtust `from` või `zh`.
- `setMode(mode)` valib režiimi `page`, `app` või `s3`; vaikimisi on `page`.
- `setOut(dir)` määratleb `page` ja `app` väljundjuhurütmika. Ehitamise eel puhastatakse vastav `<out>/<mode>`. S3 režiim ei loe ega puhasta väljundkausi.
- `setCacheDir(dir)` määrab vahemälu juhtkataloogi; vaikimisi on see `.cache/webc-site`.
- `setImportmap(enable = true)` juhib, kas kasutatakse konfiguratsioonis määratud impordikaardistust; vaikimisi on see lubatud.
- `setExtensionless(enable)` juhib, kas staatiliste ressursside laiendus on välja jäetud; jätmata ära korral kasutatakse konfiguratsiooni väärtust, režiimis `s3` jäetakse laiendus välja vaikimisi.
- `setTran(enable)` kontrollib, kas ehitamise eel kutsubi tõlkimiskallbacki. S3 režiim hügab vaikimisi tõlkimise ära; teised režiimid loevad seadistuse `tran` väärtuse.
- `setWriteHistory(enable = true)` kontrollib, kas kirjutatakse lehe ajaloosse. S3 režiimis on ajalugu ainult lugemisrežiimis.

### Staatilised ressursid

- `setCdnOut(dir)` määratleb lokaalse ehituse ressursiväljundkausta.
- `setCdnPrefix(prefix)` määrab ressursside aadressi eesliidese; lõpp-tõkk lisatakse vajadusel.
- `setSuffix(suffix)` määrab ühtse laienduse; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` ja `setBinSuffix` katavad vastava ressursi tüübi eraldi.
- `setEmit(emit)` kohandab staatiliste ressurside kirjutamist. Kallback saab `(buf, kind, ext, hash)` ja tagastab ressursivõtme. Markdowni võti peab säilitama `.md` piirde.
- `setS3Hooks(false)` laseb välisel avaldamissüsteemil kaks objektipaari üle võtta ja jätab konfiguratsioonis määratud avaldamiskutse vahele.
- `setConcurrency(n = 16)` piirab kohandatud ressursi kirjutamiskutsete paralleelsust. Sisemine mälu- ja kettakirjutamine täidetakse otse.

### Eelvaade ja tagasiside

- `setPreview(enable)` käivitab ehitamise järel lokaalse eelvaateserveri.
- `setHost(host)` ja `setPort(port)` määratlevad eelvaate kuulamise aadressi ja porta; jätmata korral kasutatakse seadetes olevad `preview.host` ja `preview.port`.
- `setTranslate(translate)` registreerib tõlkefunktsiooni. Tõlkimise lubamisel kutsub `translate(conf)` ära enne ehitamist.
- `setPublish(publish)` registreerib komponentide avaldusfunktsiooni. `page` režiimis kutsub `publish(conf, cacheDir, version)` ära.

## Ehituse tulemus

`await job.build()` tagab käesoleva ehituse kokkuvõtte:

- `mode`: käesolev ehitusrežiim.
- `page` ja `app` tagastavad `out_dir` ja `cdn_out_dir`.
- S3 režiim tagastab `s3: [assets, pages]`. Mõlemad on `Map<objektivõti, [Buffer, MIME tüüp]>` ja vastavad vastavalt sõltumatu ressursidomeenile ja põhisaidile. Esilehe võti on `index.html`, keele esilehe ja dokumendivõtmed on kujul `zh`, `zh/doc/dev`, tüüp on `text/html; charset=utf-8`.
- `comp_li`: ehituses osalevate komponentide nimede loetelu.
- `lang_li`: Selle saidi keelte loend, mis on järjestatud keelmenüü järjekorras.
- `route_li`: lehtede väljundi teede loetelu, keele eesliide ilma.
- `lang_hash_li`: iga keele `[i18n_hash, data_hash]` ressursiriitsi loetelu.
- `pfx_li`: `[asset, data, i18n, font]` nelja ressursiklassi eesliited.
- `font_math_key`: valemitega lehtedel kasutatava matemaatika fondi aadress, valemite puudumisel tühi sõne.
- `emit_cnt` ja `dedup_cnt`: kirjutatud ja duplikaatideta ressursside arv.
- `page_count`: kanooniliste lehtede arv, keele koopiad ja ümbersuunamislehed arvesse ei võeta.
- `any_math`: kas on lehti, mille jaoks peab matemaatika fondi laadima.
- `favicon_generated`: kas käesoleval korral uuendas saidi ikooni.
- Eelvaate lubamisel tagastatakse lisaks `url` ja `server`; teenuse sulgemiseks kasuta `server.stop()`.

## Saidi konfiguratsioon

Vaikimisi seaded tulevad `site/site.nt`. Põhilised väljad:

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

- `url` on saidi juhaadress, `name` ja `author` määravad lehtede metaandmed.
- `from` määrab lähtkeele. Ehitaja tuvastab leheküljed selle keele kataloogist, loeb avaldamisoleku ja salvestab algteksti muutmise aja.
- `lang.default` määrab keele, mida kasutatakse, kui külastajal puudub sobiv keel; vaikimisi on see `en` ja see peab sisalduma saidi keelte loendis. Lehele, millel puudub keele eesliide, juurdepääsul võrreldakse esmalt salvestatud valikut, seejärel brauseri keelt ja lõpuks kasutatakse väärtust `lang.default`.
- `lang.order` määrab loendi järjekorras esile tõstetavad keeled. Eelmises näites on esile tõstetud inglise keel ja lihtsustatud hiina keel; sama keelt saab määrata ainult ühe korra ja mitteaktiivsed keeled jäetakse vahele.
- Ülejäänud keeled järjestatakse sisseehitatud järjekorras, kohandatud keeled paigutatakse koodi järgi lõppu. Kui `lang.order` on välja jäetud, järgivad kõik keeled sisseehitatud järjekorda. Ehitusprogramm genereerib otse järjestatud `LANG_LI`, järjestamine ei muuda väärtust `lang.default`.
- `out` määrab väljundjuurkataloogi.
- `li` Konfigureeri ülemise riba välislingid kirjutamisjärjekorras. Võtmename algavad väikese tähega ning võivad sisaldada väikeseid tähti, numbreid, sidepunkte ja alljooneid; need vastavad [LinkMenu](https://webc.site/zh/ui/LinkMenu) ikooni klassinimedele. Väärtus peab olema täielik HTTP- või HTTPS-aadress. Tühja väärtuse korral peidetakse sisenemispunkt; kui on ainult üks üksus, avatakse link otse.
- Mallid, sõnastikud, sisenemispunktid ja ajalooteave asuvad saidi kataloogis vastavalt `pug/`, `i18n/`, `entry/` ja `history.csv`.
- `doc_comp` määratleb Markdown-dokumentides kasutatavad komponendid, vaikimisi `Code`, `H1`, `Md`, `O`.
- `css` on globaalsete stiilitabelite loetelu, `app` režiimis ignoreeritakse.
- `math.font` on valevalemite sisaldavate lehtede laaditav fontsuu, `md` määratleb dokumendilinkide, sisukorra ja piltide baasadressi ning väiste linkide uues aknas avamise.
- `favicon` määratleb saidi ikooni lähtefaili, taustavärvi, paadi, nime ja teemavärvi; `app` režiimis ikooni ei genereerita.
- `preview.host` ja `preview.port` on eelvaateteenuse vaikeseaded.
- Vaikimisi kasutatakse 404 lehe renderdamiseks sisseehitatud `pug/404.pug` ja `view/http404.js` faili; seda saab kohalikult üle kirjutada failiga `site/pug/404.pug` või `site/view/http404.js`, või selle saab välja lülitada, määrates `site.nt` failis `not_found: false`.

### Sihtmärkide seaded ja avalikustamine

`page`-, `app`- ja `s3`-lõigud katavad vastavate režiimide konfiguratsiooni; saidi kataloogi fail `publish.js` vaikimisi ekspordi objekti `{ page, app, s3 }`, mis liidetakse vastava sihtmärgi konfiguratsiooniga.

- `prefix` määratleb staatiliste ressursside aadressi eesliida; `page` vaike on `/a/`, `s3` peab olema seadistatud samasse päritolust erineva aadressiks.
- `cdn_out` määratleb lokaalse ressursikausta, mida kasutatakse ainult lokaalse väljundi puhul. `suffix` määratleb ressursi piirde. Markdowni puhul säilitatakse alati `.md`.
- `extensionless` määrab, kas ressursside laiendused jäetakse vahele.
- `importmap` määratleb väliste sõltuvuste kaardistuse. Nime ja aadressi mõlemad peavad lõppema `/`-ga või mõlemad mitte lõppema `/`-ga. `app` režiimis tuleb kõik sõltuvused eelnevalt pakkida; importmapi ei tohi jätta alles.
- Konfigureerige failis `publish.js` käsk `s3.publish(assets, pages)`. Ehitaja kogub mälus täieliku loendi ja ootab, kuni avaldamiskutsed on lõppenud. Mõlema objektipaari võtmeteks on teed ja väärtusteks `[Buffer, MIME-tüüp]`. Kui kutset pole konfigureeritud, toimub ainult ehitamine.
- S3 genereerib ja komprimeerib HTML-i keele kaupa. Mitmekeelsed lingid kirjutatakse saidiplaani.
- Esimese ekraani graafika hoitakse failis [wait.svg](../../src/svg/wait.svg). Ehitamisel sisestatakse inline ainult üks SVG; `.W:before` ja `.W:after` jagavad sama `data:` aadressi, mistõttu lisapilditaotlust ei ole vaja. Kaks rõngakihti pöörlevad erinevate kiirustega, luues sisekannale voolavuse tunnet. Graafika muutmine muudab kogu selle kasutava HTML-i.
- Fikseeritud sissepunkt `/B.js` registreerib esmalt importide kaardistuse, seejärel laadib paralleelselt stiilid ja mooduliskriptid. Kõikide taotluste lõppemisel eemaldatakse `body` elemendilt `W` klass. Kui süsteemi seaded vähendavad dünaamilisi efekte, on graafika paigal; skriptide keelamisel kuvatakse staatiline sisu otse.
- Avaldamisel seadistage `Content-Type` objekti tüübi järgi. Laadige esmalt üles hästitagavaralised ressursid. Esimesel ühendusel kirjutage kõigepealt `B.js`, seejärel tavaline leht ja avaleht. Järgmiste avaldamiste korral vahetage pärast avalehte `B.js`. Seadistage `/B.js` jaoks `Cache-Control: no-store` ning laske CDN-il ja serveri tööjoontel vahemälu vahele jätta.
- `webc site s3 --preview` teenindab lehekülgi ja staatilisi ressursse otse mälust, jättes avaldamiskutse vahele. Juurete välja arvatud suunatakse aadressid, mille lõpus on kaldkriips, 301-ga vastavale aadressile ilma lõppkaldkriipsuta, säilitades päringuparameetrid.

### Navigatsioon ja marsruudid

`nav` määratleb navigatsiooni üksused; igaüks sisaldab `key`, `href` ja valikulise `match`. `key` vastab tõlkevõtmele, `href` on sihilehe väljunditeekond, `match` määrab, kas aktiivne üksus esiletõstetakse.

`route` määratleb lehe allika ja väljundi; iga üksuse väljad on järgmised:

- `src`: lähtefaili mall, toetab `{lang}`, `{name}` ja `{path}`. Jätmata märkimata peetakse, et lehel on ainult väljund.
- `out`: väljunditeekonna mall, võib kasutada samu asendajaid nagu `src`.
- `view`: renderdamise vaate nimi, vaike on `doc`.
- `ignore`: ignoreeritavate failinimede või suhtlike teekondade nimekiri.
- `rss`: väärtusega `true` lisatakse vaikimisi RSS, võib ka kirjutada kanali nime.
- `back`: tagasimisi siht; sisaldab `out`, tõlkevõtme `label` ja `mode` (`all` või `mob`).
- `href_base`, `dir_base`, `img_base`: määravad üle dokumendilinkide, sisukorra ja piltide baasadressi.
- `ext_blank`: määrab üle, kas väised lingid avatakse uues aknas.

Lehed on stabiilselt sorteeritud väljundtee järgi; samalt väljundilt säilitatakse ainult esimene vastav allikas.

- Avaldamisrežiimid (`page`, `app`, `s3`): kui allikas dokumendi päises on määratud väärtus `publish: false`, hüpatakse üle kogu marsruudi ja see välistatakse täielikult komponentide kataloogist, demo sõnaraamatust, mitmekeelsest indekseerimisest ja väljundfailidest. Avaldatud lehtedel peavad olema olemas kõikide sihtkeelte tõlked; kui tõlge puudub, on see tühjaks jäetud või on see eraldi märgitud mustandina, peatub ehitus enne avaldamiskataloogi puhastamist ja annab kokkuvõtliku veateate. Ehituse eel kontrollitakse ka keelekotte ja sõnaraamatu puuduvaid sõnu.
- Arendusrežiim (`webc dev`): lehed ja komponendid, millel on märge `publish: false`, kuvavad endiselt lühikirjelduse, põhiosa ja demo ning neid märgitakse kaardidel ja pealkirjades sildiga „Avaldamata", kuid need ei sisaldu `llms.txt`-is, `sitemap.xml`-is ega RSS-is. Puuduvad tõlked ei takista olemasolevate keelte lehtede vaatamist; mitmetõlgitud dokumendi või blogi keelte asukoha juhitamisel tagastatakse 404.

## Mitmekeelne indeks

Failis `site.nt` määrake `url` ametliku saidi täielikuks aadressiks, näiteks `https://webc.site`. Nii `page` kui ka `s3` avaldavad põhisaadil keeleindeksi ja saidikaardi. Arendusserver kasutab `page` teid. Võrguühenduseta rakendus väljundab ainult `index.html` ja `app.js`.

- `/llms.txt` loetleb indeksi sisenemispunktid keelte kaupa, kusjuures vaikimisi külastuskeel on esimesel kohal.
- `/zh/llms.txt` loetleb pealkirjad, tutvustused ja Markdown-aadressid, rühmitades need dokumentide, blogipostituste ja komponentide järgi. Teistes keeltes asendatakse `zh` vastava keelekoodiga.
- `/sitemap.xml` on otsingumootoritele esitatav üldine indeks. Iga keele puhul alustatakse sellistest failidest nagu `/zh/sitemap.xml.gz`. Kui aadresse on üle 50 000 või dekompressitud fail ületab 50 MiB, luuakse jätkuna `sitemap-2.xml.gz` ja muud jaotised. Paigaldamisel pakutakse gzip-faile muutumatuna, et vältida korduvat tihendamist.
- Iga saidikaardi kirje sisaldab ainult kanoonilist veebiaadressi, loetledes saadaolevad tõlked ja `x-default`, mis osutab väärtusele `lang.default`. Kui lähtetekstil on ajalugu, kirjutatakse `lastmod`. Tõlgetel pole eraldi muudatuste ajalugu, seega jäetakse see väli välja.

### Markdowni põhitekst

Põhitekst eksportitakse ainult lehtedelt, millel on lähtefail. Ehitamine eemaldab päise metaandmed; hoidla failid ja pildid kasutavad uuesti `md` baas-aadressi.

- `page` pakub otse faile nagu `/zh/index.md` ja `/zh/doc/dev.md`. Põhitekstide vahel saab nendele teedele omavahel linkida.
- S3-režiimis paigutatakse sisu ressursikogumisse, mille võtmenimi on `<hash>.md` ja tüüp `text/markdown; charset=utf-8`. Ehitaja määrab esmalt sisu aadressi ning genereerib seejärel selle aadressi viitavad leheküljed ja indeksid.
- `s3` režiimis viitavad põhitekstis dokumendivahelised lingid vastava keele veebilehtedele, vältimaks kahe dokumendi failinimede omavahelist sõltuvust. Veebileht pakub käesoleva versiooni Markdowni aadressi.

Veebilehed viitavad keeleindeksile `rel="describedby"`-ga ja põhitekstile `rel="alternate" type="text/markdown"`-ga. Lehe või keele vahetamisel uuendatakse sünkroonselt standardne aadress, keeltevahelised lingid, jagamiskokkuvõte ja struktureeritud andmed. 404-leht on märgistatud `noindex`-iga.

Vormingu kohta vt [llms.txt ettepanekut](https://llmstxt.org/), [saidikaardi protokolli](https://www.sitemaps.org/protocol.html) ja [Google'i mitmekeelsete veebilehtede juhendit](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Avalikud failid

Projekti juhurütmika `public/` vastab veebisaia juhteele. Arendusrežiimis pakub faile Rsbuild, `page` kopeerib need väljundkausta ja S3 režiim loeb need põhisaidi objektikogusse. Offline rakendus ei sisalda neid faile.

- Saikausti ikoon loetakse sikaust `logo.svg`. Lokaalne ehitus kopeerib allikafaali väärtuseks `public/favicon.svg`. S3 režiim loob mälus samannimise objekti. Mõlemad režiimid loovad `favicon.ico`, PNG ja rakenduse manifasti. Brauser loeb vahekaardi ikooni asukohast `/favicon.ico`.
- Arendusserver jälgib ikooni lähtefaili. Salvestamisel genereeritakse ikoon automaatselt uuesti ja teavitatakse lehte uuendamise kohta. Kui SVG-i hetkeks ei saa parsida, säilitatakse eelnev ikooniversioon; paranduse tegemist jätkatakse uuendamist.
- Rakenduse manifest pakub 192 ja 512 piksliseks vastavalt läbipaistvaid ja maskitavaid ikooni. Maskitavad ikoonid ja Apple'i puuteekraani ikoonid kasutavad taustavärvi `favicon.bg`-na. `favicon.pad` tähistab ühepoolset padju 64 ühikuse kanvasel, vaike on 12. Maskitavatel ikoonidel peab olema vähemalt 14, et ruudus kujunduse neli nurka jääks ka [ringikujulisele ohutul alale](https://www.w3.org/TR/appmanifest/#icon-masks).
- Kommitida ikooni lähtefailid, saidi konfiguratsioon ja käsitsi hooldatavad avalikud failid. `public/` all automaatselt genereeritud ikoonid ja rakenduse manifesti ei pea kommitima; failinimed on näha projekti juurkataloogi `.gitignore`-st.
- Esimesel käivitamisel luuakse puuduva `robots.txt`; seejärel säilitatakse käsitsi tehtud muudatused. Domeeni nime muudatuse korral palun värskendage samas failis olevat saidikaardi aadressi.
- Domeeni kinnituse failid saab paigutada `public/` katalogisse. Saitikaart ja RSS genereeritakse marsruutide alusel; käsitsi hooldamist pole vaja.

## Abiexpordid

Tee kaupa importimisel avatakse järgmised ehitusabi liidesed:

- `@webc.site/site/conf.js` funktsioon `confLoad(options)`: parameetrid hõlmavad `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` ja `importmap`; tagastab normaliseeritud saidikonfiguratsiooni.
- `@webc.site/site/dev.js` eksportib vaikimisi arendusteeninduse käivitamisfunktsiooni, parameetrid hõlmavad `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` ja `host`.
- `@webc.site/site/route.js` funktsioon `routeScan(conf)`: tagastab `{ comp_li, lang_li, page_li, draft_comp_li }`.
- `@webc.site/site/public.js` `publicCopy({ public_dir, out_dir, worker_file })` kopeerib avalikke faile ja ehitab Service Workeri; `faviconWatch(conf, cache_dir, reload)` jälgib ikooni lähtefaili.
- `@webc.site/site/history.js` `historyRead(csv_path)` loeb lehe ajalugu; `historySync(csv_path, item_li, cwd, now_iso?)` liidab ja kirjutab ajalugu.
- [Käsurea tööriist](https://www.npmjs.com/package/@webc.site/cli) on seadistatud tõlgete ja komponentide avalikustamise tagasisidestusega.
