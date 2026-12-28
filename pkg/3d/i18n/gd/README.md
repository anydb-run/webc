# @webc.site/3d

Dùmhlachadair WGSL airson tasglainnean WebC 3D, luchadair Rspack, is inneal-lìn-ùghdarrachaidh airson tomhas-dearbhaidh WebGPU. Gun eisimeachd runtime, chan eil cruthan a' bhrabhsair air a dhìth.

Tha ro-shealladh co-phàirtean agus togail làrach a’ co-roinn an aon loidsig dùmhlachaidh shàidhigear. Thèid an t-ionad ro-sheallaidh a ghineadh ann an cuimhne gun sgriobt sealach a sgrìobhadh. Cleachdas an sgriobt an dùmhlachadair tro an às-mhalairt bhunaiteach `import pack from '@webc.site/3d'`.

## Stàladh is dùmhlachadh fèin-ghluasadach

Stàlaich e mar eisimeachd leasachaidh roghainneil:

```sh
bun i -D @webc.site/3d
```

Nuair a bhios `@webc.site/3d` air a stàladh sa phròiseact, cleachdaidh `@webc.site/rsbuild` gu fèin-ghluasadach `@webc.site/3d/loader.js` gus a h-uile faidhle `*.wgsl.js` a dhùmhlachadh sa thogail chinnais; chan eil buaidh sam bith air làraich gun a' phacaid sin stàlaichte.

## Lìne-ùghdarrachaidh

- `webc-3d mesh <pasgan stòrais...>`：Sgrùd an innleag a chaidh a ghineadh, crìochan nan earrannan agus co-chòrdalachd Safari, gun feum sealladair a fhosgladh
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: dùmhlaich an t-seadair is toir a-mach meud raw / gzip / Brotli is an co-mheas dùmhlachaidh
- `webc-3d check <shader.wgsl.js...>`: Cleachd `--browser chrome|webkit|safari|both|all` gus an neach-braoidse a thaghadh (re `chrome` mar dhealachadh, `both` = gun-chinn `chrome` is gun sgrìon `webkit`), co-dhùn an dà fhòirm leudaichte is bheag aig an aon àm, agus falbh le stàtas neo-niallach ma tha mearachdan no rabhaidhean ann
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Luchdaich `bench.js` onn an còmhraidhean tasgarrach, tomhaidh meud nan seòlaichean, an tòiseachadh, agus ùine CPU is WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: Esport screenshot gach ìre a rèir `bench.js`; ma chaidh `--diff` a shonadh, às-làigh staitistig mhearachd phicsil
- `webc-3d preview <assetDir> [-p 3200]`: tòisich air seirbheis ro-shealladh bheò le tionndadh cùl-fhond dhorcha/geal is sealladh ìre frèam
- `webc-3d audit <target>`: Seachna fo-luchd togail no seòladh-lìn; mar dhealachadh, cleachdar gun-chinn `chrome`; faodar `--browser webkit` a chleachdadh airson gun sgrìon WebKit air macOS, `--browser both` airson gun-chinn dà-innle; cleachd `--paths` gus duilleagan a shonadh, `--viewports` gus seallaidhean a shonadh, `--wait` gus ùine feitheamh ann am milisegundaichean a shonadh às deidh deise; chaidh eadar-ghlèimh nan grèithean a dhearbhadh aig deireadh an stòc ma tha tiotal trì-thaobhach air an duilleag-dhachaigh (chan urrainn do mhodh-lìn mearachdan tràth a ghlacadh)
- Ruith `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` gus a' cho-phàirt a dhearbhadh gu dìreach, a' dol seachad air togail an làraich is sgrùdadh an duilleig. Gus an beòthachadh a fhaicinn fa leth, faodaidh tu `webc-3d preview ui/Captcha3d` a ruith; briog an sgrion gus a chluich a-rithist. Faodaidh `bench.js` a' cho-phàirte àirde a shònrachadh tro `cssHeight`, agus bayta sampla a ghintinn ann an Bun tro `fixture()`; ghlacas an sampla sin le `poseMake(data)` sa bhrabhsair.
- `webc-3d verify <fo-luchd togail> <còmhraidhean tasgarrach...> -o <còmhraidhean às-mhìn>`: Seachna grìd, seòlaichean, deuchainnean bhunait, framan cudromach is duilleagan fhìor ro lìbhrigh; cleachd aon bhrabhsair gun-chinn no uinneag ghoigheil Safari san aon chuairt agus saor e aig deireadh, air mearachd, no nuair a gheibhear comharra bhriseadh; mar dhealachadh, cleachdar gun-chinn `both` (`chrome` + gun sgrìon `webkit`), agus tog uinneag Safari fhìor dìreach nuair a thèid `--browser safari` no `all` a shonadh gu soilleir; tha `WEBC_SAFARI_DRIVER=mcp` a' gairm draìbh MCP siostaim, `WEBC_SAFARI_DRIVER=tp` a' dearbhadh foillseachadh teicnigeach gu sgiobalta, agus falbhar le stàtas neo-niallach air teirb
- Tha tùs-lèin an draìbheir `webkit` gun sgrìon suidhichte aig `native/webkit/`; air a' chiad ruith, cleachdar `zig cc` gu fèin-ghluasadach (le `/usr/bin/clang` mar dhùthchas) gus a cho-dhùnadh agus a chumail ann an `.cache/webkit-runner`
- Nuair nach eil fèin-ghluasadachd Safari air a cheadachadh, bidh an inneal a' feuchainn ceadachadh gun eadar-ghnìomh a-mhàin; nuair a bhios cead a dhìth no feum facal-faire a chur a-steach, bidh mearachd a' nochdadh gu dìreach

## Cuingealaichean an t-seadair

- Cleachd a-mhàin comharrachaidh Bheurla, cunbhalan snàmh-deiche, is eisg-riagaidean; bidh eisg-bloc a' dèanamh dh'fhàilligeadh an dùmhlachaidh
- Cùm ainmean nan ionnsaighean (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), ainmean nan feartan is pàirtean nan vectaran
- An dèidh riaghlaidhean an dùmhlachaidh a atharrachadh, cleachd `webc-3d check` is `webc-3d shot --diff` gus co-ionannas an togail is na dealbh a dhearbhadh
