# @webc.site/3d

Chombo cha komuta-mstari cha WGSL compressor, Rspack loader na WebGPU validation benchmark kwa vifaa vya WebC 3D. Hakuna utegemezi wa runtime, kioo hakihitaji kufafanua.

Kipengele cha kuangalia mapema na ujenzi wa tovuti vinatumia mantiki moja ya ukandamizaji wa shader. Njia ya kuingilia kuangalia mapema huzalishwa kwenye kumbukumbu bila kuandika skripti ya muda. Skripti hutumia ukandamizaji kupitia uagizaji wa kawaida `import pack from '@webc.site/3d'`.

## Uwekaji na Ukusanyo wa Kiotomatiki

Weka kama utegemezi wa kuchagua wa uandishi:

```sh
bun i -D @webc.site/3d
```

Baada ya mradi kuweka `@webc.site/3d`, `@webc.site/rsbuild` itatumia kiotomatiki `@webc.site/3d/loader.js` kukusanya faila zote za `*.wgsl.js` wakati wa ujenzi wa uzalishaji; tovuti zisizokuwa na kitu hiki hazipathiriwa kwa usawa.

## Komuta-Mstari

- `webc-3d mesh <directory ya rasilimali...>`: Kagua indexi zilizozalishwa, mipaka ya sehemu, na utengenekefu wa Safari, bila kuhitaji kufungua kivinjari
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: Kukusanya shader na kutoa ukubwa wa raw / gzip / Brotli pamoja na uwiano wa ukusanyo
- `webc-3d check <shader.wgsl.js...>`: tumia `--browser chrome|webkit|safari|both|all` kuchagua kivinjari (chaguo-msingi `chrome`, `both` ni `chrome` headless na `webkit` nje ya skrini), inasanyisha hali ya kupanuka na hali ya kufupisha kwa wakati mmoja, inakiuka hali isiyo-sifuri ukilipo makosa au onyo
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: inasoma `bench.js` ndani ya safu ya rasilimali, inapima ukubwa wa shader, muandazaji, na wakati wa CPU na WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: inahamisha picha za skrini za awamu zote kulingana na `bench.js`, inatoa takwimu za hitilafu ya pikseli wakati `--diff` imebainishwa
- `webc-3d preview <assetDir> [-p 3200]`: Anzisha huduma ya mwonekano wa moja kwa moja yenye kubadilisha mandhari nyeupe na nyeusi na kuonyesha kasi ya fremu
- `webc-3d audit <target>`: inachunguza safu ya ujenzi au URL; chaguo-msingi ni `chrome` headless, inaweza kutumia `--browser webkit` kutekeleza WebKit nje ya skrini kwenye macOS, `--browser both` kutekeleza injini mbili headless; tumia `--paths` kubainisha kurasa, tumia `--viewports` kubainisha vidonge vya mwonekano, tumia `--wait` kubainisha millisekundi za kusubiri baada ya kuwa tayari; kurasa la nyumbani lenye kichwa cha stereoscopic litalihakikisha tofauti ya herufi baada ya kupaka mstari kuimali (hali ya URL haitaweza kukamata makosa ya awali ya kuburuditisha)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` inakagua kipengele moja kwa moja, ikiruka ujenzi wa tovuti na ukaguzi wa ukurasa. Ili kuangalia uhuishaji pekee, unaweza kutekeleza `webc-3d preview ui/Captcha3d` na kubofya kwenye picha ili kuurudia. `bench.js` ya kipengele inaweza kuweka urefu kwa kutumia `cssHeight`, na `fixture()` inaweza kuzalisha baiti za mfano katika Bun; `poseMake(data)` ya kivinjari hupokea mfano huo.
- `webc-3d verify <safu ya ujenzi> <safu za rasilimali...> -o <safu ya matokeo>`: inachunguza gridi, shader, uchunguzi wa msingi, fremu muhimu na kurasa halisi kabla ya kuhifadhi; inatumia tena kivinjari kimoja headless au dirisha la uotomatiki la Safari mzunguko mmoja na kuichia mwishoni, ukilipo makosa au kupokea ishara ya kukata; chaguo-msingi ni injini mbili headless `both` (`chrome` + `webkit` nje ya skrini), inavutia dirisha halisi la Safari pele tu wakati `--browser safari` au `all` zimebainishwa wazi, inaunga mkono `WEBC_SAFARI_DRIVER=mcp` kutaja driva ya MCP ya mfumo, `WEBC_SAFARI_DRIVER=tp` kuhakiki toleo la kiufundi peke yake, inarudi hali isiyo-sifuri kama imekosa
- Driva ya msimbo chanzo wa `webkit` nje ya skrini iko katika `native/webkit/`, mara ya kwanza inatumia `zig cc` (kurejea `/usr/bin/clang`) kusanyisha na kuhifadhi kwenye `.cache/webkit-runner`
- Wakati Safari ya uotomatiki haijaidhinishwa, zana inajaribu tu idhini isiyo na kuingiliana; wakati haki zimepotea au inahitaji nywila, inaripoti kosa moja kwa moja

## Mipaka ya Shader

- Tumia vitambulisho vya Kiingereza, konstanti za float za desimali na maoni ya mstari pekee; maoni ya kundi yatashindisha ukusanyo
- Hakikisha majina ya kuingia (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), majina ya sifa na vigezo vya vekta yanabaki
- Baada ya kubadilisha kanuni za ukusanyo, tumia `webc-3d check` na `webc-3d shot --diff` kuhakiki utenganishaji na usawa wa picha
