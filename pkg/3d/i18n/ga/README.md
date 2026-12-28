# @webc.site/3d

Uirlis shraithe ordú do aschaid WebC 3D: comhábhar WGSL, lódálaí Rspack agus bunlíne bailiúcháin WebGPU. Gan spleáchais rith-ama; ní gá dhíchódú sa bhrabhsálaí.

Comhroinntear an loighic comhbhrúite shéadair idir réamhamharc comhpháirteanna agus tógáil shuíomhanna. Gintear pointe iontrála an réamhamhairc sa chuimhne gan script sealadach a scríobh. Úsáideann an script an comhbhrúiteoir trí `import pack from '@webc.site/3d'` a onnmhairiú mar rogha réamhshocraithe.

## Suíomh agus comhábhrú uathoibríoch

Suir é mar shpleáchas forbartha roghnach:

```sh
bun i -D @webc.site/3d
```

Nuair a shuitear `@webc.site/3d` sa phróiseáil, úsáidfidh `@webc.site/rsbuild` `@webc.site/3d/loader.js` go huathoibríoch chun gach comhad `*.wgsl.js` a chomhábhrú le linn tógála táirgthe; ní bhíonn aon thionchar ar na suíomhanna nach bhfuil an baic sin suite orthu.

## Sraith ordú

- `webc-3d mesh <comhphas áiseanna...>`：Seiceáil na hinnéacsanna a ghintear, teorainneanna gcodáin agus comhoiriúnú Safari, gan gá brabús a oscailt
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: comhábhrú an tsuaiteoraigh agus aschur méideanna raw / gzip / Brotli agus cóimheas comhábhrú
- `webc-3d check <shader.wgsl.js...>`: Úsáid `--browser chrome|webkit|safari|both|all` chun an brabhsálaí a roghnú (is é `chrome` an réamhshocruit; is é `both` brabhsálaí gan-uilinn `chrome` agus `webkit` as-clár); compáiltear an foirm leathnaithe agus an foirm bhrúite in éineacht, agus scaoileann sé le stád neamh-nialasach nuair a bhíonn earráidí nó rabhráin ann
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Léamh an comhad `bench.js` atá sa chatalóg acmhainní, agus tomhaiseann sé tois na n-séidéar, an túsghinearálú agus an t-ama a chaitear ag an gCPU agus ag WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: Aslonnaíonn sé grianghraif scáithíne ag gach céim de réir `bench.js`, agus nuair a bhíonn `--diff` sonraithe, soláthraíonn sé staitisticí earráide picteilín
- `webc-3d preview <assetDir> [-p 3200]`: tosú seirbhís réamhamhairc beo le socrú cúlra éadrom/domhsach agus taispeáint ráta frámaí
- `webc-3d audit <target>`: Seiceáil catalóg tógála nó URL; de ghnáth úsáidtear `chrome` gan-uilinn, is féidir `--browser webkit` a úsáid chun WebKit as-clár a rith ar macOS, `--browser both` chun dhá inneall gan-uilinn a rith; úsáid `--paths` chun leathanaigh a shonrú, `--viewports` chun an fhhuinneog amhairc a shonrú, `--wait` chun an uimhir mhillisiníonna a shonrú le fanacht nuair atá sé réidh; nuair a bhriseann an stróc ar phríomhlíne le teideal 3D, seiceálann sé codarsnacht na nglife (ní féidir earráidí lódála luaithe a ghabháil sa mhodh URL)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` — glac leis an gcomhpháirt go díreach, seachnaigh tógáil an láithreáin agus airmhearrt an leana. Chun an ghluaiseadh a fheiceáil ar aonair, is féidir `webc-3d preview ui/Captcha3d` a rith; cliceáil an scáileán chun é a ath-rith. Is féidir don `bench.js` den chomhpháirt airde a shonrú trí `cssHeight`, samplaí beart a ghnéathú i mBun trí `fixture()`, agus glacann `poseMake(data)` an bhráiféara an sampla sin.
- `webc-3d verify <catalóg tógála> <catalóg acmhainní...> -o <catalóg aschuir>`: Roimh seoladh, seiceálann sé na greillí, na séidéar, na tástálacha bunlíne, na frámaí ríomhacha agus na leathanaigh fíora; i n-aon chomhthreol, athúsáidtear aon bhrabhsálaí gan-uilinn nó fuinneog uathoibrithe Safari agus saorthaítear é ar deireadh, ar earráid nó nuair a ghabhtar comhartha comharra; de ghnáth úsáidtear an dá inneall gan-uilinn `both` (`chrome` + `webkit` as-clár), agus ní thosaítear fuinneog fíor Safari ach nuair a bhíonn `--browser safari` nó `all` sonraithe go hindí; tacaítear le `WEBC_SAFARI_DRIVER=mcp` chun an tiománaí MCP córas a ghairm, `WEBC_SAFARI_DRIVER=tp` chun leagan réamhaisnéise teicniúil a bhrath in aonad, agus sroichtear stád neamh-nialasach ar theip
- Tá foinse an tiomóra `webkit` as-clár suite i `native/webkit/`; an chéad uile, úsáidtear `zig cc` go huathoibríneach (le cúlaithe ar `/usr/bin/clang`) chun é a chompáil agus a chaistiú i `.cache/webkit-runner`
- Nuair nach bhfuil uathoibriú Safari údaraithe, ní dhéanann an uirlis ach iarracht údarú neamh-idirghabhach; nuair a bhíonn cead ar easp nó nuair a iarrtar focal foluairnice a chur isteach, tuairisceann earráid díreach

## Srian suaitheoraigh

- Úsáid aon chomhartha Béarla, tairisigh shiúil adaimh agus nótaí líne amháin; teipfidh an comhábhrú i gcás nótaí bloca
- Coinnigh ainmna ionchuir (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), ainmna airí agus comhpháirteanna veicteoireacha
- Iarbhíonadh rialacháin chomhábhrú, úsáid `webc-3d check` agus `webc-3d shot --diff` chun comhpháirteacht comhphailseála agus comhionannas radhairc a sheiceáil
