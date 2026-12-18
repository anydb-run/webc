# Veebisaidi ehitusliides

Ehitab saidi konfiguratsiooni, Markdowni dokumendid, komponentide demod ja avalikud ressursid deploy-lemiseks valmis staatiliseks veebisaidiks, väljastades vajadusel laaditavaid interaktiivseid saari, keelepaki, saidikaarti ja ikooni. Toetab kolme režiimi: `page`, `app` ja `s3`.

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
- `setUiDir(dir)` määrab komponentide kataloogi; jätmata ära korral kasutatakse konfiguratsiooni väärtust `ui_dir` või `ui`.
- `setFromLang(lang)` määrab allikeele; jätmata ära korral kasutatakse konfiguratsiooni väärtust `from` või `zh`.
- `setMode(mode)` valib režiimi `page`, `app` või `s3`; vaikimisi on `page`.
- `setOut(dir)` määrab väljundi juhtkataloogi; jätmata ära korral kasutatakse konfiguratsiooni väärtust `out`. Tegelik väljund asub asukohas `<out>/<mode>`, režiimis `s3` lisandub selle alla ka `www`. Ehitus puhastab praeguse režiimi väljundikataloogi.
- `setCacheDir(dir)` määrab vahemälu juhtkataloogi; vaikimisi on see `.cache/webc-site`.
- `setExt(ext)` määrab lehtede marsruudi laienduse; vaikimisi on see tühi sõne, režiimis `app` ei lisata laiendust kunagi.
- `setImportmap(enable = true)` juhib, kas kasutatakse konfiguratsioonis määratud impordikaardistust; vaikimisi on see lubatud.
- `setExtensionless(enable)` juhib, kas staatiliste ressursside laiendus on välja jäetud; jätmata ära korral kasutatakse konfiguratsiooni väärtust, režiimis `s3` jäetakse laiendus välja vaikimisi.
- `setTran(enable)` juhib, kas enne ehitamist kutsube tõlgendus tagasiside; jätmata ära korral kasutatakse konfiguratsiooni väärtust `tran`.
- `setWriteHistory(enable = true)` juhib, kas kirjutada lehekäsitelu ajalugu; keelamisel loetakse ainult juba olemasolevat ajalugu.

### Staatilised ressursid

- `setCdnOut(dir)` määrab ressursside väljundikataloogi.
- `setCdnPrefix(prefix)` määrab ressursside aadressi eesliidese; lõpp-tõkk lisatakse vajadusel.
- `setSuffix(suffix)` määrab ühtse laienduse; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` ja `setBinSuffix` katavad vastava ressursi tüübi eraldi.
- `setEmit(emit)` määrab kohandatud ressursside kirjutamise. `emit(buf, kind, ext, hash)` saab vastuvõtmiseks ressursi sisu, tüübi numbru, laienduse ja sisu lahtri ning tagasisitab ressursi võtme. Jätmata ära korral kirjutatakse ressursside kataloogi; režiimis `s3` kutsube lisaks ka `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` määrab ressursside paralleelse kirjutamise arvu.

### Eelvaade ja tagasiside

- `setPreview(enable)` käivitab ehitamise järel lokaalse eelvaateserveri.
- `setHost(host)` ja `setPort(port)` määratlevad eelvaate kuulamise aadressi ja porta; jätmata korral kasutatakse seadetes olevad `preview.host` ja `preview.port`.
- `setTranslate(translate)` registreerib tõlkefunktsiooni. Tõlkimise lubamisel kutsub `translate(conf)` ära enne ehitamist.
- `setPublish(publish)` registreerib komponentide avaldusfunktsiooni. `page` režiimis kutsub `publish(conf, cacheDir, version)` ära.

## Ehituse tulemus

`await job.build()` tagab käesoleva ehituse kokkuvõtte:

- `mode`: käesolev ehitusrežiim.
- `out_dir` ja `cdn_out_dir`: saidi juhkataloogi ja staatiliste ressursside kataloogi absoluutsed teed.
- `comp_li`: ehituses osalevate komponentide nimede loetelu.
- `lang_li`: ehitatud keelte loetelu.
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
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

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
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` on saidi juhaadress, `name` ja `author` määravad lehtede metaandmed.
- `from`, `out`, `ui_dir` ja `ext` määravad ehitamise vaikimisi väärtused, mida ülesande meetodid võivad ülikirjutada.
- `pug`, `view`, `i18n`, `entry`, `history` ja `public` on suhtelised asukohad saidikataloogi või projekti juhakataloogi suhtes.
- `doc_comp` määratleb Markdown-dokumentides kasutatavad komponendid, vaikimisi `Code`, `H1`, `Md`, `O`.
- `css` on globaalsete stiilitabelite loetelu, `app` režiimis ignoreeritakse.
- `math.font` on valevalemite sisaldavate lehtede laaditav fontsuu, `md` määratleb dokumendilinkide, sisukorra ja piltide baasadressi ning väiste linkide uues aknas avamise.
- `favicon` määratleb saidi ikooni lähtefaili, taustavärvi, paadi, nime ja teemavärvi; `app` režiimis ikooni ei genereerita.
- `preview.host` ja `preview.port` on eelvaateteenuse vaikeseaded.
- `not_found.view` määrab 404 lehe vaate; jätmata märkimata kontrollitakse, kas `pug/404.pug` eksisteerib.

### Sihtmärkide seaded ja avalikustamine

`page`, `app` ja `s3` jaotised määravad üle vastavate režiimide seadeid; `publish`-ile osutav JS-moodul eksportib vaikimisi `{ page, app, s3 }` objekti, mis liidetakse vastava sihtmärgi seadetega.

- `prefix` määratleb staatiliste ressursside aadressi eesliida; `page` vaike on `/a/`, `s3` peab olema seadistatud samasse päritolust erineva aadressiks.
- `cdn_out` määratleb staatiliste ressursside väljundkataloogi, `suffix` määrab ressursside järelliida, `ext` määrab lehe marsruudi laienduse.
- `extensionless` määrab, kas ressursside laiendused jäetakse vahele.
- `importmap` määratleb väliste sõltuvuste kaardistuse. Nime ja aadressi mõlemad peavad lõppema `/`-ga või mõlemad mitte lõppema `/`-ga. `app` režiimis tuleb kõik sõltuvused eelnevalt pakkida; importmapi ei tohi jätta alles.
- `s3.upload` vastuvõtmaks ressursside võtme, sisu ja MIME-tüübi, et üles laadida staatilisi ressursse. Jätmata märkimata kirjutatakse ainult kohalikku katalogisse.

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

Frontmatteris väärtusega `publish: false` märgitud Markdown-lehed jäetakse vahele. Lehed järjestatakse väljunditeekonna järgi stabiilselt; samale väljundile jätetakse esmalt leitud sobiv allikas.

## Avalikud failid

Projekti juurkataloogi `public/` vastab saidi juurteekonnale. Arenduse ajal teenindab failide esitamist Rsbuild otse; `page` ja `s3` ehitamisel kopeeritakse need saidi juurkatalogisse. Võrguvaba `app` ei sisalda neid faile.

- Saidi ikoon lugeme vaikimisi failist `site/logo.svg`; `favicon.src`-ga saab määrata tee suhtes saidi konfigureerimise failiga. Ehitamisel kopeeritakse lähtefail muutmata kujul `public/favicon.svg`-na ning genereeritakse `favicon.ico`, PNG-d ja rakenduse manifest. Brauser loeb vaate ikooni `/favicon.ico`-st.
- Arendusserver jälgib ikooni lähtefaili. Salvestamisel genereeritakse ikoon automaatselt uuesti ja teavitatakse lehte uuendamise kohta. Kui SVG-i hetkeks ei saa parsida, säilitatakse eelnev ikooniversioon; paranduse tegemist jätkatakse uuendamist.
- Rakenduse manifest pakub 192 ja 512 piksliseks vastavalt läbipaistvaid ja maskitavaid ikooni. Maskitavad ikoonid ja Apple'i puuteekraani ikoonid kasutavad taustavärvi `favicon.bg`-na. `favicon.pad` tähistab ühepoolset padju 64 ühikuse kanvasel, vaike on 12. Maskitavatel ikoonidel peab olema vähemalt 14, et ruudus kujunduse neli nurka jääks ka [ringikujulisele ohutul alale](https://www.w3.org/TR/appmanifest/#icon-masks).
- Kommitida ikooni lähtefailid, saidi konfiguratsioon ja käsitsi hooldatavad avalikud failid. `public/` all automaatselt genereeritud ikoonid ja rakenduse manifesti ei pea kommitima; failinimed on näha projekti juurkataloogi `.gitignore`-st.
- Esimesel käivitamisel luuakse puuduva `robots.txt`; seejärel säilitatakse käsitsi tehtud muudatused. Domeeni nime muudatuse korral palun värskendage samas failis olevat saidikaardi aadressi.
- Domeeni kinnituse failid saab paigutada `public/` katalogisse. Saitikaart ja RSS genereeritakse marsruutide alusel; käsitsi hooldamist pole vaja.

## Abiexpordid

Tee kaupa importimisel avatakse järgmised ehitusabi liidesed:

- `@webc.site/site/conf.js` `confLoad(options)`: parameetrid hõlmavad `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; tagastab normaliseeritud saidikonfiguratsiooni.
- `@webc.site/site/dev.js` eksportib vaikimisi arendusserveri käivitamisfunktsiooni; parameetrid hõlmavad `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- `@webc.site/site/route.js` `routeScan(conf)`: tagastab `{ comp_li, lang_li, page_li }`.
- `@webc.site/site/public.js` `publicCopy({ public_dir, out_dir, worker_file })` kopeerib avalikke faile ja ehitab Service Workeri; `faviconWatch(conf, cache_dir, reload)` jälgib ikooni lähtefaili.
- `@webc.site/site/history.js` `historyRead(csv_path)` loeb lehe ajalugu; `historySync(csv_path, item_li, cwd, now_iso?)` liidab ja kirjutab ajalugu.
- [Käsurea tööriist](https://www.npmjs.com/package/@webc.site/cli) on seadistatud tõlgete ja komponentide avalikustamise tagasisidestusega.
