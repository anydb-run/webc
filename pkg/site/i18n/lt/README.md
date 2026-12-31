# Svetainės kūrimo sąsaja

Sukurkite iš Markdown dokumentų ir komponentų demonstracijų daugiakalbį statinį svetainės puslapį arba neprisijungimo programą. Internetinė svetainė siūlo iš anksto atvaizduotus puslapius, interaktyvius komponentus, įkeliamus pagal poreikį, modeliams suprantamą dokumentacijos indeksą ir suglaudintą svetainės žemėlapį.

Importuokite `init` iš `@webc.site/site` ir perduokite projekto šakninį katalogą. Kiekvienas `init(cwd)` sukuria atskirą užduotį. Pagal poreikį iškvieskite `setXxx`, tada atlikite `await job.build()`. Numatytai skaitomas `site/site.nt`, o kūrimo režimas – `page`. Visi nustatymų metodai grąžina dabartinę užduotį, todėl juos galima kviesti grandine.

## Naudojimas

Demonstracija pateikta [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Sukuria statinių puslapių išvestį, neatlieka vertimo ir istorijos įrašymo
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Užduoties metodai

### Įvestis ir kūrimo režimas

- `init(cwd = process.cwd())` sukuria atskirą kūrimo užduotį.
- `setConf(path)` nurodo svetainės konfigūracijos failą; nenurodžius skaitomas `site/site.nt`.
- `setSiteDir(dir)` nurodo svetainės katalogą; numatytasis – `site`.
- `setUiDir(dir)` nurodo komponentų katalogą; pagal nutylėjimą naudojamas `ui`.
- `setFromLang(lang)` nurodo šaltinio kalbą; nenurodžius naudojamas konfigūracijoje nurodytas `from` arba `zh`.
- `setMode(mode)` pasirenka `page`, `app` arba `s3`; numatytasis – `page`.
- `setOut(dir)` Nustato `page` ir `app` išvesties šakninį katalogą. Kūrimo metu duomenys įrašomi tame pačiame lygyje esančiame laikinajame kataloge, o `<out>/<mode>` pakeičiamas tik baigus kurti puslapius, išteklius ir komponentų paketus. Nepriklausomi išteklių katalogai perjungiami kartu, nepavykus – atliekamas atšaukimas. S3 režimas nesukuria ir neišvalo išvesties katalogo.
- `setCacheDir(dir)` nurodo talpyklos šaknį; numatytasis – `.cache/webc-site`.
- `setImportmap(enable = true)` nurodo, ar naudoti konfigūracijoje nurodytas importo žemėlapius; numatytai įjungta.
- `setExtensionless(enable)` nurodo, ar praleisti statinių išteklių plėtinius; nenurodžius naudojamas konfigūracijoje nurodytas vertė, o `s3` režime jie numatytai praleidžiami.
- `setTran(enable)` valdo, ar prieš statymą yra iškvietiamas vertimo atgalinis pranešimas. S3 režime vertimas pagal nutydimą praleidžiamas, kiti režimai skaito `tran` iš konfigūracijos.
- `setWriteHistory(enable = true)` valdo, ar įrašoma puslapių istorija. S3 režime istorija visada tik skaitoma.

### Statiniai ištekliai

- `setCdnOut(dir)` nustato vietinio statymo išteklių išvesties katalogą.
- `setCdnPrefix(prefix)` nustato išteklių adresų prefiksą; pabaigoje automatiškai pridedamas pasvirasis brūkšnis.
- `setSuffix(suffix)` nurodo bendrą plėtinį; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` ir `setBinSuffix` atskirai pakeičia atitinkamų išteklių tipų plėtinius.
- `setEmit(emit)` leidžia pritaikyti statinių išteklių įrašymą. Atgalinis pranešimas gauna `(buf, kind, ext, hash)` ir grąžina išteklio raktą. Markdown raktai turi išlaikyti `.md` priesagą.
- `setS3Hooks(false)` leidžia išoriniam skelbikliui perimti abiejų objektų grupių valdymą ir praleisti konfigūracijoje nurodytus skelbimo skambučius.
- `setConcurrency(n = 16)` apriboja pasirinktinių išteklių įrašymo skambučių konkurenciją. Įdiegti atminties ir disko įrašymo procesai vykdomi tiesiogiai.

### Peržiūra ir grįžtamieji skambučiai

- `setPreview(enable)` po kūrimo paleidžia vietinį peržiūros serverį.
- `setHost(host)` ir `setPort(port)` nurodo peržiūros serverio klausymosi adresą ir uostą; nenurodžius naudojami konfigūracijoje nurodyti `preview.host` ir `preview.port`.
- `setTranslate(translate)` registruoja vertimo funkciją. Įjungus vertimą prieš kūrimą iškviečiama `translate(conf)`.
- `setPublish(publish)` Registruoja komponentų skelbimo funkciją. Kviečiama tik tada, kai `page` įjungtas komponentų rodinys ir yra oficialių komponentų: `publish(conf, comp_li, version, dict_map)`. Įrašykite į šios užduoties `conf.out_dir`. `dict_map` pagal komponentų katalogus pateikia išskaitus žodynus.

## Išorinis skelbimas

Importuokite `release` iš `@webc.site/site`. Naudodami `const [url, compile] = release(cwd)`, perskaitykite svetainės adresą, suradę atitinkamą išteklių domeną, iškvieskite `await compile(cdn_prefix, progress)`. Pasirinktinis `progress` priima etapo pavadinimą ir kiekį.

Abi žingsniai naudoja tą patį `site.nt` perskaitymą. Kūrėjas grąžina `[assets, pages, lang_li]`, o įkėlimą atlieka kviečiantysis kodas, praleidžiant svetainės paskelbimo grįžtamuosius kvietimus.

## Kūrimo rezultatai

Maršrutizavimas, demonstracija ir žodynas naudoja tą pačią paskelbimo sritį. Demonstracinė svetainė skenuoja oficialius komponentus ir svetainės įėjimus, o verslo svetainė renka komponentus tik pagal svetainės nuorodas. Tiesioginės ar netiesioginės juodraščių nuorodos sukelia priklausomybių grandinės pranešimą. Serverio pusės atvaizdavimas ir komponentų platinimas naudoja tą patį žodyną. Gamybinis kūrimas tiesiogiai pateikia įėjimo šaltinį paketuotojui ir iš įėjimo priklausomybių diagramos perskaito skriptus bei stilius. Tik kūrimo paslauga ir `webc gen` rašo į `site/.gen`.

`page` ir `s3` naudoja tą patį piktogramų, statinių failų ir serverio gijų skriptų generavimo procesą. Statiniai failai tikrinami kartu su konfigūracijoje nurodytais stiliais, o minkštosios nuorodos į juodraščių išteklius nutraukia kūrimą. Kūrimas iš disko tiesiogiai kopijuoja paprastus statinius failus, o sugeneruotos piktogramos rašomos tik į išvesties katalogą. `page` komponentų paketas tiesiogiai naudoja atmintyje esantį atsisiuntimų sąrašą ir failus. Paprastos verslo svetainės negeneruoja komponentų katalogo ar demonstracijos įėjimo. `app` seka puslapių duomenis pagal kalbas, o baigus paketavimą įrašo šiuos duomenis kaip parametrus į neprisijungimo skriptą, kad paketuotojas neturėtų analizuoti visos svetainės puslapių duomenų.

`await job.build()` grąžina šio kūrimo santrauką:

- `mode`: dabartinis kūrimo režimas.
- `page` ir `app` grąžina `out_dir` ir `cdn_out_dir`.
- S3 režimas grąžina `s3: [assets, pages]`. Jie atitinka atskirus išteklių domenus ir pagrindinę svetainę, o duomenys saugomi pagal objektų raktus kaip `[Buffer, MIME tipas, pilnas santrauka?]`. Įdiegtas išteklių rašiklis pateikia pilną santrauką, kurią paskelbėjas gali panaudoti iš naujo; puslapių ir pasirinktinių rašymo rezultatų santraukas apskaičiuoja paskelbėjas. Pradinio puslapio raktas yra `index.html`, kalbinių pradinio puslapio ir dokumentacijos raktai atrodo taip: `zh`, `zh/doc/dev`, o tipas – `text/html; charset=utf-8`.
- `comp_li`: kūrimui dalyvavusių komponentų pavadinimų sąrašas.
- `lang_li`: šios svetainės kalbų sąrašas, išrikiuotas pagal kalbų meniu tvarką.
- `route_li`: puslapių išvesties kelių sąrašas, nepridedant kalbos prefiksų.
- `lang_hash_li`: kiekvienos kalbos `[i18n_hash, data_hash]` išteklių maišų sąrašas.
- `cdn_prefix` – bendras skriptų, duomenų, žodynų ir šriftų išteklių adresų priešdėlis.
- `font_math_key`: matematinių šriftų adresas, naudojamas puslapiuose su formulėmis; jei tokių nėra, grąžinamas tuščias stringas.
- `emit_cnt` ir `dedup_cnt`: įrašytų ir po deduplikavimo likusių išteklių skaičiai.
- `page_count`: standartinių puslapių skaičius, neskaitant kalbų kopijų ir nukreipimo puslapių.
- `any_math`: ar yra puslapių, kuriems reikia įkelti matematinius šriftus.
- `favicon_generated`: ar šį kartą iš naujo sugeneruota svetainės piktograma.
- Įjungus peržiūrą papildomai grąžinami `url` ir `server`; serverį galima sustabdyti naudojant `server.stop()`.

## Svetainės konfigūracija

Numatytoji konfigūracija pateikta `site/site.nt`. Pagrindiniai laukai:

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

- `url` – svetainės šaknies adresas, o `name` ir `author` naudojami puslapių metainformacijai.
- `from` nurodo šaltinio kalbą. Kūrėjas iš šios kalbos katalogo aptinka puslapius, perskaito paskelbimo būseną ir užregistruoja originalaus teksto pakeitimo laiką.
- `lang.default` nurodo kalbą, naudojamą, kai lankytojas neturi atitinkančios kalbos; numatytoji – `en`, privalu būti svetainės kalbų sąraše. Lankant puslapius be kalbos prefikso, pirmiausia atitinkamas išsaugotas pasirinkimas, tada – naršyklės kalba, galiausiai – `lang.default`.
- `lang.order` pagal sąrašo tvarką nurodo kalbas, fiksuojamas viršuje. Pavyzdys fiksuoja anglų ir supaprastintą kinų kalbas viršuje; tą pačią kalbą galima nurodyti tik kartą, o neįgalintas kalbos praleidžiamos.
- Likusios kalbos išdėstomos pagal integruotąją tvarką, pritaikytos – pagal kodą, sąrašo gale. Palikus `lang.order` neįtrauktam, visos kalbos seka integruotąją tvarką. Generatorius tiesiogiai sukuria išrikiuotą `LANG_LI`; rikiavimas nekeičia `lang.default`.
- `out` nurodo išvesties pagrindinį katalogą.
- `li` Konfigūruokite viršutinės juostos išorines nuorodas rašymo tvarka. Rakto pavadinimai prasideda mažąja raide ir gali apimti mažąsias raides, skaičius, brūkšnelius bei požymius; jie atitinka [LinkMenu](https://webc.site/zh/ui/LinkMenu) piktogramos klasės pavadinimus. Vertė turi būti visas HTTP arba HTTPS adresas. Palikus lauką tuščią, įvesties taškas bus paslėptas; esant tik vienai nuorodai, ji bus atidaryta tiesiogiai.
- Šablonai, žodynai, įėjimai ir istorija svetainės kataloge yra atitinkamai `pug/`, `i18n/`, `entry/` ir `history.csv`.
- `doc_comp` nurodo Markdown dokumentams naudojamus komponentus; numatytieji – `Code`, `H1`, `Md` ir `O`.
- `css` – visuotinių stilių lapų sąrašas; `app` režime jis ignoruojamas.
- `math.font` – tai šriftų stilių lentelė, įkelama puslapiuose su formulėmis, o `md` valdo dokumentų nuorodas, turinio sąrašo ir vaizdų bazines nuorodas bei išorinių nuorodų atidarymo naujame lange elgesį.
- `favicon` valdo svetainės piktogramos šaltinio failą, fono spalvą, laisvąją erdvę, pavadinimą ir teminę spalvą; `app` režime piktogramos negeneruojamos.
- `preview.host` ir `preview.port` yra peržiūros serverio numatytosios reikšmės.
- Numatytoji 404 puslapis atvaizduojamas integruotais `pug/404.pug` ir `view/http404.js`; juos galima perrašyti vietiniais `site/pug/404.pug` arba `site/view/http404.js`, o `site.nt` nustatytus `not_found: false` – išjungti.

### Tikslinė konfigūracija ir skelbimas

`page`, `app`, `s3` sekcijos atitinkamai perrašo atitinkamų režimų konfigūraciją. Svetainės katalogo `publish.js` numatytasis eksportas – `{ page, app, s3 }` objektas, kuris sujungiamas su atitinkama tiksline konfigūracija.

- `prefix` nustato statinių išteklių adreso priešdėlį; `page` režime pagal numatytuosius nustatymus jis yra `/a/`, o `s3` režime būtina nustatyti adresą, esantį kitame šaltinyje nei svetainė.
- `cdn_out` nustato vietinių išteklių katalogą, naudojama tik vietinei išvestiui. `suffix` nustato išteklių priesagą. Markdown visada išlaiko `.md`.
- `extensionless` valdo, ar išteklių plėtinys praleidžiamas.
- `importmap` nustato išorinių priklausomybių žemėlapį. Tiek pavadinimai, tiek adresai turi baigtis `/` arba visiškai negalėti baigtis `/`. `app` režime visos priklausomybės turi būti supakuotos iš anksto, todėl importų žemėlapio palikti negalima.
- `publish.js` faile konfigūruokite `s3.publish(assets, pages)`. Kūrėjas atmintyje surenka visą sąrašą ir laukia, kol bus užbaigti skelbimo skambučiai. Abiejose objektų grupėse raktai yra keliai, o reikšmės – `[Buffer, MIME tipas]`. Nenurodžius skambučių, vykdomas tik sąrašo sudarymas.
- S3 pagal kalbą generuoja ir suglaudina HTML. Kelikalbius nuorodas įrašoma svetainės žemėlapyje.
- Pradinio ekrano grafikas prižiūrimas [wait.svg](../../src/svg/wait.svg). Sukūrimo metu įterpiamas tik vienas SVG, `.W:before` ir `.W:after` dalijasi tuo pačiu `data:` adresu, todėl papildomos vaiko užklausos nereikia. Dvi žiedo sluoksniai sukasi skirtingu greičiu, o vidiniam kraštui suteikiamas srauto pojūtis. Grafiką pakeitus pasikeis visas jį naudojantis HTML.
- Fiksuota įvesties taška `/B.js` pirmiausia registruoja importų žemėlapius, tada lygiagrečiai krauna stilius ir modulių skriptus. Visoms užklausoms pasibaigus nuo `body` nuimama `W` klasė. Kai sistemoje nustatyta sumažinti judesio efektus, grafikas nekinta, o išjungus skriptus tiesiog rodomas statinis turinys.
- Skelbiant nustatykite `Content-Type` pagal objekto tipą. Pirmiausia įkelkite maišos išteklius. Pirmą kartą prisijungę pirmiausia parašykite `B.js`, tada paprastus puslapius ir pradinį puslapį. Vėlesnių leidimų metu po pradinio puslapio perjunkite `B.js`. `/B.js` nustatykite `Cache-Control: no-store` ir užtikrinkite, kad CDN bei serverio darbiniai gijos praleistų talpyklą.
- `webc site s3 --preview` pateikia puslapius ir statinius išteklius tiesiogiai iš atminties, praleidžiant skelbimo skambučius. Išskyrus šakrinį kelią, adresai, baigiantis skersbrūkšniu, su 301 kodu nukreipiami į adresus be galinio skersbrūkšio, išlaikant užklausos parametrus.

### Navigacija ir maršrutai

Vidinis persiuntimas pagal maršrutą nustato reikalingas šonines juostas; pagrindinis turinys ir šoninė juosta skaitomi lygiagrečiai. To paties adreso šoninės juostos ir paieška dalijasi in-flight užklausomis – užklausa nutraukiama tik tada, kai paskutinis ją skaitantis komponentas ją palieka. Neprisijungus veikiančioje programoje duomenys skaitomi tiesiogiai iš įterpto turinio.

`nav` ir `route` abu naudoja išėjimo kelią `out` kaip raktą; `nav` įrašai viršutiniame stabe rodomi jų rašymo tvarka, paryškavimo atitikimui naudojamas `out` statinis priešpriekis (pvz., `doc/{path}` atitinka `doc` ir `doc/*`). `nav` įrašai su užklotais turi eksplizityviai nurodyti `href` (pvz., `href: doc`).

Kiekvienas įrašas palaiko šiuos laukus:

- `i18n`: naudojamas tik `nav`, atitinkamas vertinimo raktas, numatyta reikšmė – `out`.
- `href`: naudojamas tik `nav`, navigacijos nuorodos tikslinis išėjimo kelias, numatyta reikšmė – `out`.
- `src`: šaltinio failo šablonas, palaiko `{lang}`, `{name}` ir `{path}`. Neįrašius, laikomas tik išėjimą turinčiu virtualiu puslapiu.
- `view`: atvaizdavimo vaizdo pavadinimas; pagal numatytuosius nustatymus – `doc`.
- `ignore`: ignoruojamų failų pavadinimų arba santykinių kelių sąrašas.
- `rss`: nurodžius `true`, pridedamas numatytasis RSS; taip pat galima nurodyti kanalo pavadinimą.
- `back`: grįžimo tikslas, apima `out`, vertinimo raktą `i18n` ir `mode` (`all` arba `mob`).
- `href_base`, `dir_base`, `img_base`: perrašo dokumentų nuorodų, turinio sąrašo ir vaizdų bazines nuorodas.
- `ext_blank`: perrašo, ar išorinės nuorodos atidarytinės naujame lange.

Dokumentų maršrutai vieningai naudoja `doc/{path}` ir `href: doc`:

- `README.md` sujungiamas į katalogo maršrutą (šaknies katalogo `README.md` išėjimas – `doc`, pokatalogo `<dir>/README.md` išėjimas – `doc/<dir>`).
- Jei svetainė apibrėžia `doc/*` maršrutą, kuriame yra `{lang}`, `<doc_root>/index.nt` privaloma deklaruoja ne tuščią šoninės juostos tvarką (palaikomi plokščiai sąrašai arba įdėti žemėlapiai, įrašuose galima praleisti `.md` prieskaitą). Trūkstant ar esant tuščiai, statymas tiesiog nutraukiamas.
- `index.nt` praleidus `README`, dokumentų pagrindinis puslapis `doc` vis tiek fiksuojamas pirmojoje vietoje; neįtraukti puslapiai pridedami pabaigoje pagal kelio abėcėlės tvarką.
- Pokatalogo `name.md`, jei pašalitus frontmatter ten lieka tik viena pirmo lygio antraštė (`# 标题`), naudojamas kaip to katalogo grupės etiketė, nekuriamas atskiras puslapis; vertimo neturint grįžtama prie šaltinės kalbos antraštės. `name.md` su turiniu vis tiek apdorojamas kaip įprastas puslapis.

Puslapiai tvirtai rikiuojami pagal išvesties kelią; to paties išvesties kelio atveju išlaikomas tik pirmas atitinkantis šaltinis.

- Skelbiant šaltinio antraštėje esantis `publish: false` iškelia atitinkamus maršrutus, komponentus, žodynus ir daugiakalbį indeksą. Jei viešas komponentas arba jo demonstracija tiesiogiai ar netiesiogiai nurodo juodraštį, kūrimas išvardija priklausomybių grandinę ir sustoja.
- Jei skelbto puslapio vertimas trūksta, yra tuščias arba atskirai pažymėtas kaip juodraštis, kūrimas apibendrina klaidas ir palieka ankstesnį skelbimo katalogą. Trūkstami žodynų žodžiai taip pat trukdo skelbti.
- Programavimo režimas (`webc dev`): pažymėti `publish: false` puslapiai ir komponentai ir toliau rodo aprašymą, turinį bei demonstraciją, o kortelėse ir antraštėse pridedamas „nepaskelbtas" žymuo, tačiau jie neįtraukiami į `llms.txt`, `sitemap.xml` ir RSS. Trūkstantys vertimai netrukdo naršyti esamomis kalbomis; kreipiantis į nepverstų dokumentų ar bloko kalbos kelius grįžtamas

## Daugiakalbis indeksas

`site.nt` faile `url` nustatykite pilną oficialios svetainės adresą, pvz., `https://webc.site`. Tiek `page`, tiek `s3` pagrindinėje svetainėje skelbia kalbų indeksus ir svetainės žemėlapius. Kūrimo serveryje taikomas `page` kelias. Neprisijungus veikiančioje programoje išvedami tik `index.html` ir `app.js`.

- `/llms.txt` kalbų sąraše pateikiami indekso įėjimai; pagal nutylėjimą pirmiausia nurodoma dabartinė kalba.
- `/zh/llms.txt` skirsto įrašus į dokumentacijos, tinklaraščio ir komponentų grupes, pateikdamas pavadinimus, santraukas ir Markdown adresus. Kitoms kalboms `zh` pakeičiamas atitinkamu kalbos kodu.
- `/sitemap.xml` yra bendrasis indeksas, siunčiamas paieškos sistemoms. Kiekvienai kalbai pradedama nuo failo, pavyzdžiui, `/zh/sitemap.xml.gz`; kai adresų skaičius viršija 50 000 arba išskleidus failas tampa didesnis nei 50 MiB, toliau generuojami fragmentai, pavyzdžiui, `sitemap-2.xml.gz`. Diegiant gzip failai pateikiami nepakeisti, kad nebūtų suglaudinti dar kartą.
- Kiekvienas svetainės žemėlapio įrašas fiksuoja tik standartinį puslapio adresą, išvardija prieinamas vertimo versijas ir `x-default`, rodantį į `lang.default`. Jei turinys turi pakeitimo istoriją, įrašomas `lastmod`. Vertimams nėra atskiro pakeitimo įrašo, todėl laukas praleidžiamas.

### Markdown pagrindinis tekstas

Pagrindinis tekstas eksportuojamas tik tiems puslapiams, kurie turi šaltinio failą. Kūrimo metu pašalinamas viršūtinės metaduomenų blokas; saugyklos failai ir paveikslėliai vėl naudoja `md` bazinį adresą.

- `page` tiesiogiai pateikia failus, pvz., `/zh/index.md`, `/zh/doc/dev.md`. Pagrindiniai tekstai gali vienas kitą nurodyti nurodydami šiuos kelius.
- S3 režimas pagrindinį turinį įtraukia į išteklių rinkinį; rakto pavadinimas – `<hash>.md`, o tipas – `text/markdown; charset=utf-8`. Kūrėjas pirmiausia nustato pagrindinio turinio adresą, tada sugeneruoja puslapius ir indeksą, nurodančius šį adresą.
- `s3` režimu pagrindinio teksto dokumentų tarpusavio nuorodos nukreipia į atitinkamos kalbos tinklalapius, kad dviejų dokumentų failų pavadinimai nebūtų priklausomi vienas nuo kito. Tinklalapis pateikia dabartinės versijos Markdown adresą.

Pradinis ekranas ir tolesnė navigacija pagal vaizdo numerį bendrina modulio įkėlos užduotis. Perjungiant straipsnius pakartotinai naudojamas jau įkeltas vaizdo kodas, o puslapio turinys ir montavimo būsena vis tiek valdomi dabartinio puslapio. Įkėlei nepavykus, kitą navigaciją modulys bus prašomas iš naujo.

Tinklalapiai per `rel="describedby"` nurodo kalbos indeksą, o per `rel="alternate" type="text/markdown"` – pagrindinį tekstą. Keičiant puslapį ar kalbą, standartinis adresas, kalbų tarpusavio nuorodos, dalijimosi santrauka ir struktūruoti duomenys atnaujinami sinchroniškai. 404 puslapis pažymimas kaip `noindex`.

Formatavimo pavyzdžiai pateikiami [llms.txt pasiūlyme](https://llmstxt.org/), [Svetainės žemėlapių protokole](https://www.sitemaps.org/protocol.html) ir [Google daugiakalbių tinklalapių gairėse](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Vieši failai

Projekto šaknyje esantis `public/` atitinka svetainės šakninį kelią. Plėtojimo metu failus pateikia Rsbuild, `page` juos kopijuoja į išvesties katalogą, o S3 režimas juos įkaito į pagrindinio domeno objektų rinkinį. Ofline aplikacija šių failų neapima.

- Svetainės ikona skaitoma iš svetainės kataloge esančios `logo.svg`. Vietinis statymas šaltinio failą kopijuoja kaip `public/favicon.svg`. S3 režimas atmintyje sukuria to paties pavadinimo objektą. Abi režimai sukuria `favicon.ico`, PNG ir programėlės manifestą. Naršyklė skirtukų ikonos skaito iš `/favicon.ico`.
- Kurimo serveris skenuodamas maršrutus skaito tik originalų tekstą; atitinkamos kalbos vertimą skaito tik tada, kai atidaromas puslapis, katalogas arba indeksas. Tiek vertimai, tiek trūkstamo vertimo rezultatai į talpyklą įrašomi iki kito skenavimo. Prieš paskelbimas vis tiek tikrinami visų puslapių vertimai.
- Programuotojo serveris trumpą laiko tarpą atlikamus svetainės, komponentų ir plėtinių katalogų išsaugojimus sujungia į vieną skenavimą. Skenavimai vykdomi iš eilės, o sėkmės atveju perjungiamas maršrutas. Konfigūracijoje klaidos esant, išsaugomas esamas puslapis, o pataisius ir dar kartą išsaugojus, bandymas atliekamas iš naujo.
- Kurimo serveris stebi piktogramos šaltinio failą. Išsaugojus jį, piktograma automatiškai sugeneruojama iš naujo ir puslapis pranešamas atnaujinti. Jei SVG laikinai negalima interpretuoti, išlaikoma ankstesnė piktogramos versija, o pataikius atnaujinimas tęsiamas.
- Programos manifešte 192 ir 512 pikselių dydžiu pateikiamos atitinkamai skaidri ir apkarpyti piktogramos. Apkarpytoms piktogramoms ir „Apple" jutiklinio ekraną piktogramoms kaip fonas naudojama `favicon.bg`. `favicon.pad` nurodo vienos pusės laisvąją erdvę 64 vienetų drobėje; pagal numatytuosius nustatymus – 12. Apkarpytoms piktogramoms būtina palikti bent 14 laisvos erdvės, kad kvadratinio elemento visi keturi kampai liktų [apvalioje saugumo zonoje](https://www.w3.org/TR/appmanifest/#icon-masks).
- Įkelkite piktogramos šaltinio failą, svetainės konfigūraciją ir rankiniu būdu prižiūrimus viešus failus. `public/` kataloge automatiškai sugeneruotų piktogramų ir programos manifesto įkelti nereikia; jų failų pavadinimai nurodyti projekto šaknyje esančiame `.gitignore` faile.
- Pirmą kartą paleidžiant sukurtas trūkstamas `robots.txt` failas, o vėliau rankiniai pakeitimai išsaugomi. Pakeitus domeną, jame nurodytą svetainės žemėlapio adresą būtina atnaujinti.
- Domeno patvirtinimo failą galima įdėti į `public/`. Svetainės žemėlapis ir RSS generuojami pagal maršrutus, todėl jų rankiniu būdu prižiūrėti nereikia.

## Pagalbiniai eksportai

Importuojant pagal kelią taip pat prieinamos šios kurimo pagalbos sąsajos:

- `@webc.site/site/conf.js` funkcija `confLoad(options)`: parametrai apima `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; grąžinama normalizuota svetainės konfigūracija.
- `@webc.site/site/dev.js` pagal nutylėjimą eksportuoja kūrimo serverio paleidimo funkciją; parametrai apima `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- `@webc.site/site/route.js` faile esanti `routeScan(conf)` funkcija grąžina `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Puslapiai, turintys šaltinio failus, pagrindinį tekstą skaito per `page.source.text(lang)`. Vietose, kur anksčiau buvo kviečiamas `text.get(lang)`, dabar kviečiama ši funkcija; tikrinant, ar yra vertimas, jis lyginamas su `undefined`.
- [Komandinės eilutės įrankis](https://www.npmjs.com/package/@webc.site/cli) jau sukonfigūruotas vertimo ir komponentų skelbimo atgalinių skambučiams.
