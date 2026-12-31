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
- `setOut(dir)` määrab `page` ja `app` väljundite juurkataloogi. Koostamisel kirjutatakse andmed samal tasemel asuvasse ajutisse kataloogi ja `<out>/<mode>` asendatakse alles pärast lehtede, ressursside ja komponentide pakettide lõpetamist. Iseseisvad ressursikataloogid lülitatakse ümber korraga ning ümberlülitamise ebaõnnestumisel tehakse tagasivõtmine. S3-režiim ei loo ega puhasta väljundkataloogi.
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
- `setPublish(publish)` registreerib komponentide avaldamise funktsiooni. Kui `page` on komponentide vaate lubanud ja on olemas ametlikke komponente, kutsutakse alla `publish(conf, comp_li, version, dict_map)`. Palun kirjutage see ülesande `conf.out_dir`-i. `dict_map` pakub komponentide kataloogide põhjal juba parsitud sõnastikke.

## Väljastamine väljastpoolt

Impordi `@webc.site/site` moodul `release`. Kasuta `const [url, compile] = release(cwd)` saidi aadressi lugemiseks, sobita ressursidomeen ja kutsu seejärel `await compile(cdn_prefix, progress)`. Valikuline `progress` võtab vastu etapi nime ja arvu.

Mõlemas etapis kasutatakse sama `site.nt` faili ühekordset lugemist. Ehitaja tagastab `[assets, pages, lang_li]`, mille üleslaadimise eest vastutab kutsev pool; saidi avaldamiskutse jäetakse vahele.

## Ehituse tulemus

Marsruutimine, esitlus ja sõnastik jagavad avaldamisulatust. Esitlussait skaneerib komponente ametlikest komponentidest ja saidi sissepääsust, ärisait aga kogub komponente ainult saidi viidete kaudu. Otse või kaudselt eelnõule viitamine teatab sõltuvuste ahelast. Serveripoolne renderdamine ja komponentide levitamine kasutavad sama sõnastikupartiat. Tootmiskomplektamine annab sissepääsu lähtekoodi otse pakendajale ning loeb skriptide ja stiilid sissepääsu sõltuvusgraafist. Ainult arendusteenus ja `webc gen` kirjutavad faili `site/.gen`.

`page` ja `s3` kasutavad ikoonide, staatiliste failide ja teenusvoonte skriptide loomiseks sama protsessi. Staatilised failid kontrollitakse koos konfiguratsioonis määratud stiilidega; eelnõuressurssidele viitavad sümboolsed lingid katkestavad ehituse. Kettale tehtav ehitus kopeerib tavalised staatilised failid otse ning loodud ikoonid kirjutatakse ainult väljundkataloogi. `page` komponentipakett tarbib otse mälus olevat allalaadimisnimekirja ja faile. Tavaline ärisait ei loo komponentide kataloogi ega esitluse sissepääsu. `app` serialiseerib lehtede andmed keele kaupa ning pärast pakendamise lõppu kirjutab need andmed parameetritena võrguühenduseta skripti, vältides nii pakendaja kohustust kogu saidi lehtede andmeid analüüsida.

`await job.build()` tagab käesoleva ehituse kokkuvõtte:

- `mode`: käesolev ehitusrežiim.
- `page` ja `app` tagastavad `out_dir` ja `cdn_out_dir`.
- S3-režiim tagastab `s3: [assets, pages]`. Need vastavad vastavalt eraldiseisvale ressursidomeenile ja põhisaadile ning salvestatakse objektivõtmete järgi kujul `[Buffer, MIME-tüüp, täielik kontrollsumma?]`. Sisemine ressursikirjutaja pakub täieliku kontrollsumma, mida avaldaja saab uuesti kasutada; lehtede ja kohandatud kirjutamistulemuste kontrollsummad arvutab avaldaja. Avalehe võti on `index.html`, keeleavalehtede ja dokumentide võtmed on kujul `zh` või `zh/doc/dev` ning tüüp on `text/html; charset=utf-8`.
- `comp_li`: ehituses osalevate komponentide nimede loetelu.
- `lang_li`: Selle saidi keelte loend, mis on järjestatud keelmenüü järjekorras.
- `route_li`: lehtede väljundi teede loetelu, keele eesliide ilma.
- `lang_hash_li`: iga keele `[i18n_hash, data_hash]` ressursiriitsi loetelu.
- `cdn_prefix` on skriptide, andmete, sõnastike ja fondide ühine ressursiaadressi eesliide.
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

Sisesed ümbersuunamised määravad marsruudi põhjal vajaliku külgriba; põhitekst ja külgriba laaditakse paralleelselt. Sama aadressi külgriba ja otsing jagavad sama käimasolevat päringut; päring katkestatakse alles siis, kui viimane lugeja lahkub. Võrguühenduseta rakendus loeb otse sisseehitatud andmeid.

`nav` ja `route` kasutavad mõlemad väljundtee `out` võtmena; `nav` kirjed ilmuvad ülaservas kirjutusjärjekorras, esiletõstamise sobivus määratakse `out` staatilise esiosa põhjal (nt `doc/{path}` sobib `doc`-ga ja `doc/*`-ga). Kohamärke sisaldavates `nav` kirjedes peab olema selgelt määratud `href` (nt `href: doc`).

Iga kirje toetab järgmisi välju:

- `i18n`: ainult `nav` kasutab, vastav tõlkevõti, vaikimisi kasutatakse `out`-i.
- `href`: ainult `nav` kasutab, navigeerimislingi sihtväljundtee, vaikimisi kasutatakse `out`-i.
- `src`: lähtefaili mall, toetab `{lang}`, `{name}` ja `{path}`. Vahele jätmisel peetakse virtuaalseks leheküljeks, millel on ainult väljund.
- `view`: renderdamise vaate nimi, vaike on `doc`.
- `ignore`: ignoreeritavate failinimede või suhtlike teekondade nimekiri.
- `rss`: väärtusega `true` lisatakse vaikimisi RSS, võib ka kirjutada kanali nime.
- `back`: tagasilingi sihtkoht, sisaldab `out`, tõlkevõtit `i18n` ja `mode`-i (`all` või `mob`).
- `href_base`, `dir_base`, `img_base`: määravad üle dokumendilinkide, sisukorra ja piltide baasadressi.
- `ext_blank`: määrab üle, kas väised lingid avatakse uues aknas.

Dokumentatsiooni routid kasutavad ühtlaseina `doc/{path}` ja `href: doc`:

- `README.md` liidetakse kataloogiroutile (juhkatalogu `README.md` väljund on `doc`, alamkatalogu `<dir>/README.md` väljund on `doc/<dir>`).
- Kui saidas on defineeritud `doc/*` rout, mis sisaldab `{lang}`, tuleb `<doc_root>/index.nt`-is deklareerida mittetühi külgribajärjestus (toetab tasakujulist nimekirja või sisestatud määramist, kirjedes on lubatud jätta vahele `.md` lõpptähis). Puudulikkus või tühjus katkestab ehituse kohe.
- Kui `index.nt`-is on `README` vahele jätetud, jääb dokumentatsiooni esileht `doc` endiselt kindlalt esimese kohta; nimekirjasse lisamata leheküljed lisatakse lõppu teevälja tähestikulises järjekorras.
- Alamkataloogis asuv `name.md`, mis pärast frontmatteri eemaldamist sisaldab ainult ühte esimese taseme pealkirja (`# Pealkiri`), toimib selle kataloogi rühma sildina ega loo sõltumatut lehekülge; tõlke puudumisel tagasikäänatakse lähtkeele pealkirjale. Sisut tekstit sisaldav `name.md` käsitatakse endiselt tavalise leheküljena.

Lehed on stabiilselt sorteeritud väljundtee järgi; samalt väljundilt säilitatakse ainult esimene vastav allikas.

- Avaldamise ajal välistab lähteteksti päises olev `publish: false` vastava marsruudi, komponendi, sõnastiku ja mitmekeelse indeksi. Kui avaldatud komponent või selle esitlus viitab otseselt või kaudu mustandile, loetleb koostamine sõltuvusahela ja peatub.
- Kui avaldatud lehe tõlge puudub, on tühi või on eraldi märgitud mustandiks, koostamine koondab veateated ja jätab varasema avaldatud kataloogi alles. Ka sõnastiku puuduvad sõnad takistavad avaldamist.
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

Esimesel ekraanil ja järgnevates navigatsioonides laaditakse moodulid ühise ülesandena vaate numbri järgi. Artiklite vahetamisel kasutatakse juba laaditud vaatekoodi, kuid lehe sisu ja kinnitamise oleku eest vastutab endiselt aktiivne leht. Laadimise ebaõnnestumise korral taotletakse järgmisel navigeerimisel moodulit uuesti.

Veebilehed viitavad keeleindeksile `rel="describedby"`-ga ja põhitekstile `rel="alternate" type="text/markdown"`-ga. Lehe või keele vahetamisel uuendatakse sünkroonselt standardne aadress, keeltevahelised lingid, jagamiskokkuvõte ja struktureeritud andmed. 404-leht on märgistatud `noindex`-iga.

Vormingu kohta vt [llms.txt ettepanekut](https://llmstxt.org/), [saidikaardi protokolli](https://www.sitemaps.org/protocol.html) ja [Google'i mitmekeelsete veebilehtede juhendit](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Avalikud failid

Projekti juhurütmika `public/` vastab veebisaia juhteele. Arendusrežiimis pakub faile Rsbuild, `page` kopeerib need väljundkausta ja S3 režiim loeb need põhisaidi objektikogusse. Offline rakendus ei sisalda neid faile.

- Saikausti ikoon loetakse sikaust `logo.svg`. Lokaalne ehitus kopeerib allikafaali väärtuseks `public/favicon.svg`. S3 režiim loob mälus samannimise objekti. Mõlemad režiimid loovad `favicon.ico`, PNG ja rakenduse manifasti. Brauser loeb vahekaardi ikooni asukohast `/favicon.ico`.
- Arendusteenindaja loeb marsruute skaneerides ainult lähteteksti; vastava keele tõlke loetakse alles siis, kui külastatakse lehekülge, kataloogi või indeksit. Nii tõlkeid kui puuduvate tõlgete tulemusi salvestatakse vahemällu järgmiseks skaneerimiseks. Enne avaldamist kontrollitakse siiski kõigi lehekülgede tõlkeid.
- Arendustserver ühendab saidi, komponentide ja laienduste kataloogides lühikese aja jooksul tehtud salvestused üheks skaneerimiseks. Skaneerimine toimub järjestikku ning pärast edukat lõpetamist vahetatakse marsruuti. Konfiguratsiooni vea korral säilitatakse olemasolev leht; pärast parandamist tuleb see uuesti salvestada ja katse korrata.
- Arendusserver jälgib ikooni lähtefaili. Salvestamisel genereeritakse ikoon automaatselt uuesti ja teavitatakse lehte uuendamise kohta. Kui SVG-i hetkeks ei saa parsida, säilitatakse eelnev ikooniversioon; paranduse tegemist jätkatakse uuendamist.
- Rakenduse manifest pakub 192 ja 512 piksliseks vastavalt läbipaistvaid ja maskitavaid ikooni. Maskitavad ikoonid ja Apple'i puuteekraani ikoonid kasutavad taustavärvi `favicon.bg`-na. `favicon.pad` tähistab ühepoolset padju 64 ühikuse kanvasel, vaike on 12. Maskitavatel ikoonidel peab olema vähemalt 14, et ruudus kujunduse neli nurka jääks ka [ringikujulisele ohutul alale](https://www.w3.org/TR/appmanifest/#icon-masks).
- Kommitida ikooni lähtefailid, saidi konfiguratsioon ja käsitsi hooldatavad avalikud failid. `public/` all automaatselt genereeritud ikoonid ja rakenduse manifesti ei pea kommitima; failinimed on näha projekti juurkataloogi `.gitignore`-st.
- Esimesel käivitamisel luuakse puuduva `robots.txt`; seejärel säilitatakse käsitsi tehtud muudatused. Domeeni nime muudatuse korral palun värskendage samas failis olevat saidikaardi aadressi.
- Domeeni kinnituse failid saab paigutada `public/` katalogisse. Saitikaart ja RSS genereeritakse marsruutide alusel; käsitsi hooldamist pole vaja.

## Abiexpordid

Tee kaupa importimisel avatakse järgmised ehitusabi liidesed:

- `@webc.site/site/conf.js` funktsioon `confLoad(options)`: parameetrid hõlmavad `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` ja `importmap`; tagastab normaliseeritud saidikonfiguratsiooni.
- `@webc.site/site/dev.js` eksportib vaikimisi arendusteeninduse käivitamisfunktsiooni, parameetrid hõlmavad `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` ja `host`.
- Faili `@webc.site/site/route.js` funktsioon `routeScan(conf)` tagastab `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Lähtefailiga leheküljed lugevad põhiteksti funktsiooni `page.source.text(lang)` kaudu. Kohad, kus varem kutsuti välja `text.get(lang)`, asendatakse selle funktsiooni kuttega; tõlke olemasolu kontrollimisel võrreldakse väärtust `undefined`-ga.
- [Käsurea tööriist](https://www.npmjs.com/package/@webc.site/cli) on seadistatud tõlgete ja komponentide avalikustamise tagasisidestusega.
