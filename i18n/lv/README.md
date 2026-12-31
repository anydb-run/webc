# WebC · Tīmekļa komponentu ietvars

Minimālistiska, ietvariem neatkarīga funkcionālā tīmekļa komponentu sistēma un vairākvalodu statisko vietņu izveides rīku ķēde.

Katrs modulis tiek glabāts neatkarīgā direktorijā, kurā atrodas izkoda fails, stili, vairākvalodu terminu saraksti un priekšskatījuma sākumpunkts. To var izveidot kā ESM izstrādes produktu bez npm atkarībām, ko var tieši lejupielādēt un modificēt vai importēt, izmantojot tiešsaistes adresi.

Kompilators ar [Yuku](https://www.npmjs.com/package/yuku) identificē un pārveido `$i18n` izsauļojumus. Izstrādes laikā vārdi tiek ņemti pēc taustiņu nosaukumiem, izlaišanas laikā — pēc indeksiem; mainot valodu, saskarnes teksts tiek atjaunināts uz vietas.

## Ātrā sākšana

Instalējiet globālo komandrindas rīku (vispirms jāinstalē [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Initializējiet vietni, izveidojiet komponentus, skatiet priekšskatījumu lokālajā datorā, importējiet nepieciešamos publiskos komponentus un izveidojiet statisko vietni:

```sh
# Darbības zonas direktorijā inicializēt jaunu vietni (vienlaikus klonēt/atjaunināt webc un skill un automātiski izveidot simboliskās saites)
webc init my-site

# Izveidojiet jauna komponenta skeletu
webc new Alert

# Demonstrācijas vietnes vai atsevišķa komponenta priekšskatījuma palaišana (piekļūstiet http://127.0.0.1:3000)
webc dev
webc dev Copy

# Publisko komponentu un to atkarību lejupielāde uz ext/webc (nemainot package.json)
webc add Copy Toast

# Neatkarīga komponentu pakotnes izveide divos soļos (izkodu var lejupielādēt no dist/dl, bet tiešsaistes importēšanai un npm pakotnēm — no dist/pub)
webc dl
webc pub

# Statiskās vietnes izveide un priekšskatījums
webc site --preview
```

Otrajā solī izveidoto produktu var arī importēt tieši pārlūkprogrammā vai priekšpuses kodā (komponentus tikai ar stiliem importē, lai izraisītu blakusefektus):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Izstrādājot WebC izkoda repozitorijā:

```sh
bun i
bun dev
bun test
```

## Dokumentācijas navigācija

Ātrā sākšana:

- [Vietnes izveide un izstrāde](./start/init.md): rīka instalēšana, vietnes initializēšana, direktoriju uzdevumi un lokālās izstrādes komandas
- [Vietnes konfigurācija un dokumentācijas struktūra](./start/site.md): `site.nt` maršrutēšana, `index.nt` un `name.md` grupēšana, kā arī veidņu pārrakstīšana
- [Komponentu atkārtota izmantošana un mīksto saikņu pārvaldība](./start/add.md): publisko komponentu atkārtota izmantošana ar `webc add` mīkstajām saiknēm un atkarību nodošana

Komponentu izstrāde:

- [Komponentu izstrādes process](./guide/dev.md): četru līmeņu atkārtotas izmantošanas arhitektūra, sākumstruktūras izveide, loģikas rakstīšana un pieņemšanas process
- [Stilu un nevainojamas dizaina specifikācijas](./guide/styl.md): `Lg`/`Bg`/`Btn` pamatsistēma, klāšu vārdu konfliktu novēršana un šķidra stikla specifikācija
- [Demonstrāciju rakstīšanas un atkļūdošanas rokasgrāmata](./guide/demo.md): priekšskatījums bez backenda, vairākvalodu saturs pēc pieprasījuma, karstā atjaunināšana un pārlūkprogrammas pieņemšanas saraksts
- [Vairākvalodu atbalsts kompilācijas laikā un dokumentācijas specifikācijas](./guide/i18n.md): terminu formāts, `$i18n` makro, dinamisko datu avotu atjaunināšana un automātiskā tulkošana ar `webc tran`
- [Komponentu lapas](../../ui/): visu publicēto moduļu pārlūkošana un interaktīvas demonstrācijas reāllaikā

Izveide un sadarbība:

- [Komponentu divu soļu izplatīšana un tiešsaistes importēšana](./ship/pack.md): `webc dl`, `webc pub`, tiešsaistes URL importēšana un atsevišķu terminu kompilēšana
- [Statisko vietņu izveide un izvietošana](./ship/deploy.md): trīs režīmi — `page`, `s3` un `app`, indeksa ģenerēšana un pārbaudes pirms nodošanas
- [Sadarbība ar mākslīgo intelektu un Skill specifikācijas](./ship/skill.md): automātiska `webc.skill` pieslēgšana, specifikāciju saraksts un noslēgta sadarbības cikla nodrošināšana

## Pakotņu struktūra un direktorijas

- [@webc.site/3d](../../pkg/3d/): WGSL šejderu kompresors, Rspack ielādētājs un WebGPU validācijas rīks; sīkāka informācija pieejama [trīsdimensiju rīku dokumentācijā](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): sākumstruktūras izveide, atkļūdošana, tulkošana, divu soļu izplatīšana, komponentu lejupielāde un vietņu izveides komandrinda; sīkāka informācija pieejama [komandrindas dokumentācijā](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): `$i18n` sintakses koka kompilators, atkarību skeneris un `.nt` valodu pakotņu validators
- [@webc.site/pugc](../../pkg/pugc/): izomorfiskā Pug veidņu kompilators, kas ģenerē servera puses HTML un pārlūkprogrammas puses pieaugošos DOM moduļus
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) spraudnis, kas integrē Stylus validāciju, ceļveža ģeneratoru un `$i18n` kompilācijas pārveidi
- [@webc.site/site](../../pkg/site/): uz Pug un Markdown balstīts statisko vietņu un vairākvalodu apakšpakotņu dzinējs; sīkāka informācija pieejama [vietnes izveides saskarnes dokumentācijā](../../pkg/site/i18n/zh/README.md)

Direktoriju uzdevumi:

- `ui/<moduļa nosaukums>/`: visi moduļi, kurus var neatkarīgi referencēt un lejupielādēt. Tos iedala tīros JS rīkos (ar mazo burtu sākuma nosaukumiem), pamata stilos (ar lielo burtu sākuma nosaukumiem un tikai stiliem balstītos blakusefektu sākumpunktos) un interaktīvajos, izkārtojuma un trīsdimensiju komponentos (ar lielo burtu sākuma nosaukumiem, ietverot `demo/` un `i18n/<valoda>/`). Pilns saraksts pieejams [komponentu lapā](../../ui/).
- `site/`: demonstrācijas vietnes salikšanas slānis, kas, izmantojot [site.nt](../../site/site.nt) un Pug veidnes, veido visas vietnes skeletu un interaktīvās salas.

## Mākslīgajam intelektam paredzētas Skill specifikācijas

Kopīgajā standartu repozitorijā `webc.skill` ir apkopoti pārstrādāti noteikumi programmēšanas aģentiem. Izpildot `webc init my-site` vai lejupvērstajā vietnē palaižot `bun i` (kas aktivizē `webc hook install`), abos gadījumos vienlaikus tiek klonētas vai atjauninātas augšējā līmeņa direktorijas `../webc` un `../skill`, kā arī automātiski izveidotas relatīvās simboliskās saites. Pilns standartu saraksts un sadarbības process: [Mākslīgā intelekta sadarbība un Skill standarti](./ship/skill.md). Pirms izstrādes WebC saknes direktorijā palaidiet [`./misc/compList.js`](../../misc/compList.js), lai apskatītu esošos komponentus.

## Testēšana un validācija

Repozitorija saknes direktorijā palaidiet `bun test` un `bun run check`, lai pārbaudītu `$i18n` pārrakstīšanu kompilācijas laikā, atkarību robežu izolāciju, bez skatītāja komponentu darbības laiku, Markdown/MathML parserus, divu soļu izplatīšanas izveidi un statisko vietņu izveidi. Tulkošanas un izvietošanas lietojumus sīki izskaidro sadaļās [Vairākvalodu atbalsts kompilācijas laikā un dokumentācijas specifikācijas](./guide/i18n.md), [Statisko vietņu izveide un izvietošana](./ship/deploy.md) un [Komandrindas dokumentācija](../../pkg/cli/i18n/zh/README.md).
