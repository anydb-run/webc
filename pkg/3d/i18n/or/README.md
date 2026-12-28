# @webc.site/3d

WebC 3D ଅସେଟ୍ ପାଇଁ WGSL ସଙ୍କୋଚକ, Rspack ଲୋଡର ଏବଂ WebGPU ପ୍ରମାଣିକରଣ ବେଞ୍ଚମାର୍କ କମାଣ୍ଡ ଲାଇନ୍ ଟୁଲ୍। ଶୂନ ରନଟାଇମ୍ ନିର୍ଭରତା, ବ୍ରାଉଜରରେ ଡିକୋଡିଂ ଆବଶ୍ୟକ ନାହିଁ।

କମ୍ପୋନେଣ୍ଟ ପ୍ରିଭ୍ୟୁ ଏବଂ ସାଇଟ୍ ବିଲ୍ଡ ପାଇଁ ସେୟାର୍ ଶେଡର୍ କମ୍ପ୍ରେସନ୍ ଲଜିକ୍ ବ୍ୟବହୃତ ହୁଏ। ପ୍ରିଭ୍ୟୁ ଏଣ୍ଟ୍ରି ମେମୋରିରେ ଜେନେରେଟ୍ ହୁଏ, କୌଣସି ଅସ୍ଥାୟୀ ସ୍କ୍ରିପ୍ଟ ଲେଖାଯାଏ ନାହିଁ। ଡିଫଲ୍ଟ ଏକ୍ସପୋର୍ଟ `import pack from '@webc.site/3d'` ମାଧ୍ୟମରେ ସ୍କ୍ରିପ୍ଟ କମ୍ପ୍ରେସର୍‌କୁ ବ୍ୟବହାର କରେ।

## ସ୍ଥାପନ ଓ ସ୍ୱୟଂଚାଳିତ ସଙ୍କୋଚନ

ଅବିଧିଷ୍ଟ ଦେବେଲୋପମେଣ୍ଟ ନିର୍ଭରତା ଭାବରେ ସ୍ଥାପନ କରନ୍ତୁ:

```sh
bun i -D @webc.site/3d
```

ପ୍ରକଳ୍ପରେ `@webc.site/3d` ସ୍ଥାପିତ ହେଲେ, `@webc.site/rsbuild` ଉତ୍ପାଦନ ନିର୍ମାଣ ସମୟରେ ସ୍ୱୟଂଚାଳିତ ଭାବେ `@webc.site/3d/loader.js` ବ୍ୟବହାର କରି ସମସ୍ତ `*.wgsl.js` ଫାଇଲ୍‌କୁ ସଙ୍କୋଚିତ କରେ; ଯେଉଁ ସାଇଟ୍‌ରେ ଏହି ପ୍ୟାକେଜ୍ ନାହିଁ, ସେଗୁଡ଼ିକ ସମ୍ପୂର୍ଣ୍ଣ ଭାବେ ପ୍ରଭାବିତ ହୁଏ ନାହିଁ।

## କମାଣ୍ଡ ଲାଇନ୍

- `webc-3d mesh <ଅସେଟ୍ ଡିରେକ୍ଟରୀ...>`: ତ୍ୟାରିକ୍ରିତ ଇଣ୍ଡେକ୍ସ, ଷେଗମେଣ୍ଟ ସୀମା ଏବଂ Safari ସମ୍ବାଧ୍ୟତା ପରୀକ୍ଷା କରେ, ବ୍ରାଉଜର୍ ଖୋଲିବାର ଆବଶ୍ୟକତା ନାହିଁ
- `webc-3d pack <shader.wgsl.js> [-o <out>]` : ଶେଡରକୁ ସଙ୍କୋଚିତ କରି raw / gzip / Brotli ଆକାର ଓ ସଙ୍କୋଚନ ଅନୁପାତ ପ୍ରଦର୍ଶନ କରେ
- `webc-3d check <shader.wgsl.js...>`: `--browser chrome|webkit|safari|both|all` ବ୍ୟବହାର କରି ବ୍ରାଉଜର ବାଛିବେ (ନିର୍ଦ୍ଦିଷ୍ଟ `chrome`, `both` = headless `chrome` + offscreen `webkit`)। expanded ଓ minified ଉଭୟ compile କରିବେ; error କିମ୍ବା warning ଥିଲେ non-zero exit status ଦେଇ ବାହାରିବେ
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: asset directory ମଧ୍ୟରେ ଥିବା `bench.js` ପଢ଼ି shader size, initialization, CPU ଓ WebGPU duration ମାପିବେ
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: `bench.js` ଅନୁଯାୟୀ ପ୍ରତ୍ୟେକ stage ର screenshot export କରିବେ; `--diff` ନିର୍ଦ୍ଦିଷ୍ଟ ହେଲେ pixel error statistics output କରିବେ
- `webc-3d preview <assetDir> [-p 3200]` : ଗାঢ଼ା-ହାଲକା ପୃଷ୍ଠଭୂମି ପରିବର୍ତ୍ତନ ଓ ଫ୍ରେମ୍ ହାର ଦର୍ଶନ ସହିତ ରିଆଲ୍-ଟାଇମ୍ ପ୍ରିଭ୍ୟୂ ସେବା ଚାଳନା କରେ
- `webc-3d audit <target>`: build directory କିମ୍ବା URL ଯାଞ୍ଚ କରିବେ; ନିର୍ଦ୍ଦିଷ୍ଟ headless `chrome`, `--browser webkit` ଦେଲେ macOS offscreen WebKit ଚଳାଇବ, `--browser both` ଦେଲେ headless dual-engine ଚଳାଇବ; `--paths` ଦ୍ୱାରା page ସ୍ଥିର, `--viewports` ଦ୍ୱାରା viewport ସ୍ଥିର, `--wait` ଦ୍ୱାରା ready ପରେ wait milliseconds ସ୍ଥିର କରାଯିବ; stereoscopic title ସହିତ ଥିବା homepage ରେ stroke ସମାପ୍ତ ହେବା ପରେ glyph contrast verify ହୁଏ (URL mode ରେ initial loading error capture କରାଯାଏ ନାହିଁ)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` ଦ୍ୱାରା କମ୍ପୋନେଣ୍ଟକୁ ସିଧାସଳଖ ଯାଞ୍ଚ କରାଯାଏ, ସାଇଟ୍ ବସ୍ତାଣ ଓ ପେଜ୍ ଅଡିଟ୍ ପରିତ୍ୟାଗ ହୁଏ। ଅନୁକ୍ରମକୁ ଅଲଗା ଦେଖିବାକୁ `webc-3d preview ui/Captcha3d` ଚଲାଅ, ପରଦା ଉପରେ କ୍ଲିକ୍ କଲେ ପୁନର୍ବରଣ ହେବ। କମ୍ପୋନେଣ୍ଟର `bench.js` ରେ `cssHeight` ଦ୍ୱାରା ଉଚ୍ଚତା ନିର୍ଦ୍ଧାରଣ କରାଯାଇପାରିବ, `fixture()` ମାଧ୍ୟମରେ Bun ରେ ନମୁନା ବାଇଟ୍ ସୃଷ୍ଟି ହୁଏ, ଏବଂ ବ୍ରାଉଜରର `poseMake(data)` ସେହି ନମୁନାକୁ ଗ୍ରହଣ କରେ।
- `webc-3d verify <buildDir> <assetDir...> -o <outputDir>`: delivery ପୂର୍ବରୁ mesh, shader, benchmark, keyframe ଓ real page ଯାଞ୍ଚ ହୁଏ; same round ରେ single headless browser କିମ୍ବା Safari automation window reuse ହୁଏ ଏବଂ end, error କିମ୍ବା interrupt signal ପାଇଲେ release ହୁଏ; ନିର୍ଦ୍ଦିଷ୍ଟ headless dual-engine `both` (`chrome` + offscreen `webkit`), explicit `--browser safari` କିମ୍ବା `all` ଦେଲେ ହିଁ real Safari window open ହୁଏ, `WEBC_SAFARI_DRIVER=mcp` ଦେଲେ system MCP driver invoke ହୁଏ, `WEBC_SAFARI_DRIVER=tp` ଦେଲେ tech preview version only verify ହୁଏ, fail ହେଲେ non-zero status return ହୁଏ
- Offscreen `webkit` driver source code `native/webkit/` ରେ ଅଛି, first run ରେ automatic ଭାବେ `zig cc` (fallback `/usr/bin/clang`) compile କରି `.cache/webkit-runner` ରେ cache ରଖାଯାଏ
- Safari ଅଟୋମେସନ୍ ଅନୁମୋଦିତ ନହେଲେ, ଟୁଲ୍ କେବଳ ନିଷ୍କ୍ରିୟ ଅନୁମୋଦନ ପ୍ରୟାସ କରେ; ଅଧିକାର ଅଭାବ କିମ୍ବା ପାସୱଡ୍ ପ୍ରବେଶ ଆବଶ୍ୟକ ହେଲେ ସିଧାସଳଖ ତ୍ରୁଟି ଦେଖାଏ

## ଶେଡର ସୀମାବଦ୍ଧତା

- କେବଳ ଇଂରାଜୀ ଆଇଡେଣ୍ଟିଫାୟର୍, ଦଶମିକ ଫ୍ଲୋଟିଂ କନଷ୍ଟାଣ୍ଟ ଓ ଲାଇନ୍ କମେଣ୍ଟ ବ୍ୟବହାର କରନ୍ତୁ; ବ୍ଲକ୍ କମେଣ୍ଟ ସଙ୍କୋଚନ ବିଫଳ କରିବ
- ଏଣ୍ଟ୍ରି ପଏଣ୍ଟ ନାମ (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), ଗୁଣ ନାମ ଓ ଭେକ୍ଟର ଉପାଦାନ ରଖନ୍ତୁ
- ସଙ୍କୋଚନ ନିୟମ ପରିବର୍ତ୍ତନ ପରେ, `webc-3d check` ଓ `webc-3d shot --diff` ବ୍ୟବହାର କରି କମ୍ପାଇଲେସନ୍ ଓ ପ୍ରଦର୍ଶନ ସମତାତ୍ୱ ପ୍ରମାଣିତ କରନ୍ତୁ
