# @webc.site/3d

WGSL kompresors, Rspack ielādētājs un WebGPU validācijas benchmarka komandrindas rīks WebC 3D resursiem. Nulles izpildlaika atkarības, pārlūkā nav nepieciešama dekodēšana.

Komponentu priekšskatīšanai un vietnes veidošanai tiek izmantota viena un tā pati šadru kompresijas loģika. Priekšskatīšanas ieejas punkts tiek ģenerēts atmiņā, nerakstot pagaidu skriptu. Skripts izmanto kompresoru, izmantojot noklusējuma eksportu `import pack from '@webc.site/3d'`.

## Instalēšana un automātiskā kompresija

Instalējiet kā izvēles izstrādes atkarību:

```sh
bun i -D @webc.site/3d
```

Pēc `@webc.site/3d` instalēšanas projektā `@webc.site/rsbuild` produkcijas būvējumā automātiski izmantos `@webc.site/3d/loader.js`, lai saspiestu visus `*.wgsl.js` failus; vietnes, kurās šī pakotne nav instalēta, netiek ietekmētas vispār.

## Komandrinda

- `webc-3d mesh <resursu katalogs...>`: pārbaudīt ģenerētos indeksus, segmentu robežas un savietojamību ar Safari — pārlūka atvēršana nav nepieciešama
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: saspiež šeideru un izvada raw / gzip / Brotli izmērus un kompresijas attiecību
- `webc-3d check <shader.wgsl.js...>`: izmanto `--browser chrome|webkit|safari|both|all` pārlūka izvēlei (noklusējums: `chrome`; `both` ir bezgalvas `chrome` un no ekrāna `webkit`), vienlaikus kompilē gan paplašinātā, gan saspiestā formā; pie kļūdām vai brīdinājumiem iziet ar nenulles statusu
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: izlasa `bench.js` resursu direktorijā un mēra shadera izmēru, inicializācijas laiku, CPU un WebGPU laiku
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: saskaņā ar `bench.js` eksportē ekrānuzņēmumus katrā posmā; norādot `--diff`, izvada pikseļu kļūdu statistiku
- `webc-3d preview <assetDir> [-p 3200]`: palaiž reāllaika priekšskatījuma serveri ar gaišā un tumšā fona pārslēgšanu un kadru frekvences attēlošanu
- `webc-3d audit <target>`: pārbauda kompilācijas direktoriju vai URL; noklusējuma režīmā izmanto bezgalvas `chrome`, ar `--browser webkit` ir iespējams palaist macOS no ekrāna WebKit, ar `--browser both` — bezgalvas divu dzinēju režīmu; ar `--paths` norāda lapas, ar `--viewports` — skatlogus, ar `--wait` — gaidīšanas ilgumu milisekundēs pēc gatavības; galvenā lapa ar apjomīgiem virsrakstiem pēc kontūras zīmēšanas pārbauda glifu kontrastu (URL režīms nespēj fiksēt kļūdas sākotnējā ielādēšanas posmā)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` tieši pārbauda komponenti, izlaižot vietnes izveidi un lapu auditu. Lai atsevišķi apskatītu animāciju, var palaist `webc-3d preview ui/Captcha3d` un noklikšķināt uz attēla, lai to atskaņotu no sākuma. Komponenta `bench.js` var norādīt augstumu ar `cssHeight`, izmantot `fixture()`, lai programmā Bun ģenerētu parauga baitus, un pārlūkprogrammas funkcija `poseMake(data)` šos paraugus pieņem.
- `webc-3d verify <kompilācijas direktorija> <resursu direktorija...> -o <izvades direktorija>`: pirms nodrošanas pārbauda tīklus, shaderus, etaloņtestus, atslēgkāras un reālas lapas; vienā apgājienā atkārtoti izmanto vienu bezgalvas pārlūku vai Safari automatizācijas logu un atbrīvo to pēc beigām, kļūdas vai pārtraukuma signāla saņemšanas; noklusējuma režīmā izmanto bezgalvas divu dzinēju `both` (`chrome` + no ekrāna `webkit`), īstu Safari logu atver tikai tad, ja ekspliciti norādīts `--browser safari` vai `all`; atbalsta `WEBC_SAFARI_DRIVER=mcp` sistēmas MCP draudera izsaukšanu un `WEBC_SAFARI_DRIVER=tp`, lai atsevišķi pārbaudītu tehniskā priekšskatījuma versiju; neizdošanas gadījumā atgriež nenulles statusu
- No ekrāna `webkit` draudera avota kods atrodas `native/webkit/`; pirmajā palaišanā automātiski kompilē, izmantojot `zig cc` (rezerves risinājums — `/usr/bin/clang`), un kešo `.cache/webkit-runner`
- Ja Safari automātika nav autorizēta, rīks mēģina tikai bez interaktīvas autorizācijas; trūkstot piekļuves tiesībām vai prasa paroles ievadi, tūlīt ziņot par kļūdu

## Šeideru ierobežojumi

- Izmanto tikai angļu identifikatorus, decimālās peldošā komata konstantes un rindas komentārus; bloka komentāri izraisīs kompresijas neizdošanos
- Saglabā ieejas punktu nosaukumus (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), atribūtu nosaukumus un vektoru komponentes
- Pēc kompresijas noteikumu maiņas izmantojiet `webc-3d check` un `webc-3d shot --diff`, lai pārbaudītu kompilēšanu un attēla ekvivalenci
