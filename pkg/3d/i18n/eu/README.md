# @webc.site/3d

WebC 3D aktibentzako WGSL konprimatzailea, Rspack kargatzailea eta WebGPU baliozketa-benchmark komando-lerroko tresna. Ez du exekuzio-udekoko dependendentziarik; nabigatzaileak ez du deskodetzerik behar.

Osagaien aurrebistak eta gunearen eraikuntzak konpresioaren logika bera partekatzen dute. Aurrebistaren sarrera memoria barruan sortzen da, behin-behineko scriptik idatzi gabe. Scriptak konpresorea erabiltzen du, `import pack from '@webc.site/3d'` esportazio automatikaren bidez.

## Instalazioa eta konpresio automatikoa

Aukerako garapen-udekoko dependentzia moduan instalatu:

```sh
bun i -D @webc.site/3d
```

Proiektxuan `@webc.site/3d` instalatuta badago, `@webc.site/rsbuild`-ek ekoizpen-eraikitzean automatikoki erabiliko du `@webc.site/3d/loader.js` `*.wgsl.js` fitxategi guztiak konprimatzeko; pakete hori ez duen webguneak ez du inongo eraginik jasan.

## Komando-lerroa

- `webc-3d mesh <aktibo-direktorioa...>`: egindako indeizea, segmentu-mugak eta Safari bateragarritasuna egiaztatu, nabigailurik ireki gabe
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: shader-a konprimatu eta raw / gzip / Brotli tamaina eta konpresio-erratioa erakutsi
- `webc-3d check <shader.wgsl.js...>`: `--browser chrome|webkit|safari|both|all` erabiltzen du nabigatilea aukeratzeko (lehenetsia `chrome`, `both` bururik gabeko `chrome` eta pantoiratik kanpoko `webkit` dira), zabaldu aldaera eta konprimatu aldaera batera ebatzitzen ditu, akats edo abisu bat egonean ezero ez den egoerarekin amaitzen du
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: aktibo-direktorioan dagoen `bench.js` irakurtzen du, shaderen tamaina, hasierapena, CPU eta WebGPU denbala neurtzen ditu
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: `bench.js`-ren arabera fase bakoitzeko irudi-argiak esportatzen ditu, `--diff` zehaztuz gero pixel-errorearen estatistikak iristen ditu
- `webc-3d preview <assetDir> [-p 3200]`: ateko eta argiko atzeko-plana trukatzeko eta marka-abiadura erakusteko zuzeneko aurrebista zerbitzua abiarazi
- `webc-3d audit <target>`: eraikuntza-direktorioa edo URLa egiaztatzen du; lehenetsita bururik gabeko `chrome` erabiltzen du, `--browser webkit` macOS pantoiratik kanpoko WebKit-rako, `--browser both` bururik gabeko motor bikoitzarako; `--paths` orriak zehazteko, `--viewports` bisioportak zehazteko, `--wait` prest egoteko esnekilarrak zehazteko; izenburu estereoskopikoa duen orri nagusia marrak amaitu ondoko glifo kontrastea egiaztatzen du (URL moduan kargatze-hasierako akatsak ez dira har daitezke)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` Osagaia zuzenean egiaztatu, gune eraikitza eta orrialde-auditoria baztertuta. Animazioa bereizita ikusteko, `webc-3d preview ui/Captcha3d` exekutatu, irudia klikatu berrabiarazteko. Osagaiaren `bench.js` `cssHeight` bidez altuera zehazten da, `fixture()` bidez byte adibideak Bun-en sortzen dira, eta nabigailuko `poseMake(data)`k adibide hori jasoten du.
- `webc-3d verify <eraikuntza-direktorioa> <aktibo-direktorioa...> -o <irteera-direktorioa>`: entrega aurretik saretak, shaderak, benktak, gako-markak eta orri erlatzak egiaztatzen ditu, bira berean bururik gabeko nabigatile bakarra edo Safari automatizazio-lei bat berrerabiltzen du eta amaitzean, akatsarekin edo interruptu seinala jasotzean askatzen du; lehenetsita bururik gabeko motor bikoitza `both` (`chrome` + pantoiratik kanpoko `webkit`), soilik `--browser safari` edo `all` espeak zehazten den bitartetik Safari benetako lei bat irekitzen du, `WEBC_SAFARI_DRIVER=mcp` sistemaren MCP eragile deitzeko, `WEBC_SAFARI_DRIVER=tp` teknikako aurreikusiera edizioa banaka egiaztatzeko, akatsa gertatzeko ezero ez den egoerarekin itzultzen du
- Pantoiratik kanpoko `webkit` eragilearen iturri-kodea `native/webkit/` dago, lehen exekuzioan automatikoki `zig cc` erabiliz ebatzen du (orkabidea `/usr/bin/clang`) eta `.cache/webkit-runner`-ean kaxeatzen du
- Safari automatizazioa baimentuta ez dagoenean, tresnak interakzio gabeko baimen-eskaera soilik saiatzen da; baimenak edo pasahitz-sarrera falta bada, zuzenean akatsa itzultzen du

## Shader murrizketak

- Ingeleseko identifikatzaileak, hamarrekoko koma-zenbaki konstanteak eta lerro-komentarioak erabili soilik; bloke-komentarioek konpresioa porrotaraziko dute
- Sarrera-izena (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), propietate-izenak eta bektore-osagaiak gorde
- Konpresio-arauak aldatu ondoren, `webc-3d check` eta `webc-3d shot --diff` erabili konpilazioaren eta irudien baliokidetasuna egiaztatzeko
