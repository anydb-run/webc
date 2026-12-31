# @webc.site/3d

WebC 3D assets සඳහා WGSL compressor, Rspack loader සහ WebGPU validation benchmark command-line tool. Zero runtime dependencies; browser decoding අවශ්‍ය නොවේ.

සංරචක පූර්වාපේක්ෂාව සහ වෙබ් අඩවි ගොඩනැගීම සඳහා එකම ශේඩර් සම්පීඩන තර්කනය භාවිත කෙරේ. පූර්වාපේක්ෂා ප්‍රවේශය මතකය තුළ ජනනය කරන අතර තාවකාලික ස්ක්‍රිප්ට් ලිවෙන්නේ නැත. ස්ක්‍රිප්ටය සම්පීඩකය භාවිත කරන්නේ `import pack from '@webc.site/3d'` යන ඩිෆෝල්ට් අපනයනය හරහාය.

## ස්ථාපනය සහ ස්වයංක්‍රීය සංකෝචනය

විකල්ප dev dependency ලෙස ස්ථාපනය කරන්න:

```sh
bun i -D @webc.site/3d
```

`@webc.site/3d` install කළ project එකක, `@webc.site/rsbuild` production build අවස්ථාවේ `@webc.site/3d/loader.js` භාවිතයෙන් `*.wgsl.js` files සියල්ල ස්වයංක්‍රීයව compress කරයි; එම package install නොවූ sites කිසිදු බලපෑමක් නොමැත.

## CLI

- `webc-3d mesh <assets ඩිවයිසරිය...>`: නිපදවූ index, segment මායිම් සහ Safari අනුකුලතාවය පරීක්ෂා කරයි; බ්‍රවුසරයක් විවෘත කිරීම අවශ්‍ය නොවේ
- `webc-3d pack <shader.wgsl.js> [-o <out>]` : shader compress කර raw / gzip / Brotli size සහ compression ratio output කරයි
- `webc-3d check <shader.wgsl.js...>`: `--browser chrome|webkit|safari|both|all` භාවිතයෙන් බ්‍රව්සරය තෝරන්න (පෙරනිමි `chrome`, `both` යනු හෙඩ්ලෙස් `chrome` සහ ඔෆ්-ස්ක්‍රීන් `webkit` ය); ව්‍යාප්ත හා සංපීඩිත රූප දෙක එකවර සම්පීඩනය කරන අතර, දෝෂ හෝ අනතුරු ඇවිස් ඇති විට ශුන්ය නොවන අවස්ථා කෝඩ්‌කින් අවසන් වේ
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: අස්සෙට් ජාලය තුළ ඇති `bench.js` කියවා ෆෙහෙර් ප්‍රමාණය, ආරම්භකරණය, CPU සහ WebGPU කාලය මනිනු ලැබේ
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: `bench.js` අනුව අදියර දැනටත් පසු ස්ක්‍රීන් ෂොට් එකක් ගෙන, `--diff` දැක්වූ විට පික්සල දෝෂ සංඛ්‍යාලේඛනය ප්‍රදානය කරයි
- `webc-3d preview <assetDir> [-p 3200]` : dark/light background toggle සහ frame rate display සහිත real-time preview service start කරයි
- `webc-3d audit <target>`: බිල්ඩ් ජාලය හෝ වෙබ් ලිපිපත්‍රය පරීක්ෂා කරයි; පෙරනිමි හෙඩ්ලෙස් `chrome` භාවිතා කරයි, `--browser webkit` මගින් macOS ඔෆ්-ස්ක්‍රීන් WebKit, `--browser both` මගින් හෙඩ්ලෙස් ද්වි-එන්ජින් ධාවනය කරයි; `--paths` මගින් පිටුවන් දක්වන්න, `--viewports` මගින් දර්ශන කලාපයන් දක්වන්න, `--wait` මගින් සූදානම් වූ පසු මිලි තත්පර ගණන් වල නරඟන කාලය දක්වන්න; ඛ්ඩයක් මතුවන මුල් පිටුව, වර්ණ හැකුරුම් අවසන් වූ පසු අකුරු පර්තීපතාවය පරීක්ෂා කරයි (වෙබ් ලිපිපත්‍රය ආකෘතියෙන් පූර්ව බෑනෑ ගනුදේම් දෝෂ ගෙන නොයයි)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` ඛණ්ඩය සෘජුවම පිළිගැනීමේ පරීක්ෂාවට ඉන්දවීම, වෙබ් අඩවියේ ගොඩනැගීම සහ පිටුවේ විමර්ශනය ඉවත් කිරීම. ආනිමේෂනය වෙන් කර දැක්කට, `webc-3d preview ui/Captcha3d` ධාවනය කළ හැක; රූපය ඔබා ආනිමේෂනය නැවත දර්ශනය. ඛණ්ඩයේ `bench.js` හි `cssHeight` මගින් උස නිර්දේශ කර `fixture()` මගින් Bun හි උදාහරණ බයිට නිර්මාණය කළ හැක; බ්‍රවුසරයේ `poseMake(data)` එම උදාහරණය ලබා ගනී.
- `webc-3d verify <බිල්ඩ් ජාලය> <අස්සෙට් ජාලය...> -o <ප්‍රතිදාන ජාලය>`: බෙදාදීමට පෙර ජාල, ෆෙහෙර්, බෑන්ච්මාර්ක්, මූලික ප්‍රවර්ත සහ නියමිත පිටුවන් පරීක්ෂා කරයි; එකම අවස්ථාවේදී හෙඩ්ලෙස් බ්‍රව්සරය හෝ Safari ඔටෝමේෂන් කවුන්ඩ් එකක් නැවත භාවිතා කර අවසන් වීමේදී, දෝෂවලදී හෝ බිට්ටර් සංඥාවක් ලැබුණු විට ආපසු හැරවේ; පෙරනිමි හෙඩ්ලෙස් ද්වි-එන්ජින් `both` (`chrome` + ඔෆ්-ස්ක්‍රීන් `webkit`) භාවිතා කරයි, `--browser safari` හෝ `all` වඩාත් පැහැදිලිව දක්වා ඇති විට පමණක් නියමිත Safari කවුන්ඩ් එකක් විවෘත කරයි; `WEBC_SAFARI_DRIVER=mcp` මගින් පද්ධති MCP ධාවකය භාවිතා කිරීම, `WEBC_SAFARI_DRIVER=tp` මගින් තාක්ෂණික පෙරදර්ශනය වෙනම පරීක්ෂා කිරීම ඔප්පු කරයි; පරාජය වූ විට ශුන්ය නොවන අවස්ථාවෙන් ආපසු හැරවේ
- ඔෆ්-ස්ක්‍රීන් `webkit` ධාවක මූලාශ්‍ර කේතය `native/webkit/` හි පවතී; පළමු ධාවනයේදී `zig cc` (පසුබෑම `/usr/bin/clang`) භාවිතයෙන් ස්වයංක්‍රීයව සම්පීඩනය කර `.cache/webkit-runner` හි ගබ්බා කරයි
- Safari automation අනුමත නොවන විට මෙවලම interaction-රහිත අනුමතීයක් පමණක් උත්සාහ කරයි; බලතල මන්දාගත හෝ password ඇතුළත් කිරීම ඉල්ලන විට සෘජුවම දෝෂයක් වාර්තා කරයි

## Shader නියාමන

- English identifiers, decimal float constants සහ line comments පමණක් භාවිතා කරන්න; block comments compression failure වටිනවා
- Entry names (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), property names සහ vector components preserve කරන්න
- compression rules modify කළ පසු, `webc-3d check` සහ `webc-3d shot --diff` භාවිතයෙන් compilation සහ visual equivalence validate කරන්න
