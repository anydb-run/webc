# @webc.site/3d

ឧបករណ៍ command-line សម្រាប់ធនធាន WebC 3D រួមមានកុម្ភ្រេស័រ WGSL ឡូឌឺរ Rspack និងកំណត់ស្តង់ដារពិនិត្យ WebGPU។ មិនមានពឹងផ្អែក runtime ទេ ប្រក្រាមរុញមិនចាំបាច់ដកវិភាគទេ។

ការមើលជាមុខរបស់សមាសភាគ និងការកសាងគេហទំព័រចែករំលែកតក្កវិជ្ជាបង្ហាប់ស្រទាប់ដូចគ្នា។ ចំណុចចូលសម្រាប់ការមើលជាមុខត្រូវបានបង្កើតនៅក្នុងអង្គចងចាំ ដោយមិនសរសេរស្គ្រីបបណ្ដោះអាសន្នទេ។ ស្គ្រីបប្រើឧបករណ៍បង្ហាប់តាមរយៈការនាំចេញស្តង់ដារ `import pack from '@webc.site/3d'`។

## ការដំឡើង និងការកុម្ភ្រេសស្វ័យប្រវត្តិ

ដំឡើងជាពឹងផ្អែកអភិវឌ្ឍន៍មិនចាំបាច់៖

```sh
bun i -D @webc.site/3d
```

បន្ទាប់ពីគម្រោងបានដំឡើង `@webc.site/3d` រួច `@webc.site/rsbuild` នឹងប្រើ `@webc.site/3d/loader.js` ដោយស្វ័យប្រវត្តិ ដើម្បីកុម្ភ្រេសឯកសារ `*.wgsl.js` ទាំងអស់ នៅពេល build ផលិតកម្ម ៖ គេហទំព័រដែលមិនបានដំឡើង package នេះ មិនរងផលប៉ះពាល់ទេ។

## បញ្ជាតាម command line

- `webc-3d mesh <ថតសកម្ម...>`៖ ពិនិត្យសៀវសម្ព័ន្ធដែលបានបង្កើត ព្រំដែនផ្នែក និងសមតុលភាពជាមួយ Safari មិនចាំបាច់បើកអ៊ីនធឺណិត
- `webc-3d pack <shader.wgsl.js> [-o <out>]`៖ កុម្ភ្រេស shader រួចចេញទំហំ raw / gzip / Brotli និង compression ratio
- `webc-3d check <shader.wgsl.js...>`៖ប្រើ `--browser chrome|webkit|safari|both|all` ដើម្បីជ្រើសរើស browser (មកតាមលំនាំដើមជា `chrome` រឺ `both` មានន័យជា headless `chrome` ជាមួយ offscreen `webkit`) កុំព្យឺលទាំង expanded state និង minified state ពេលតែមួយ ប្រសិនបើមានកំហុស ឬ warning នឹង exit ជា non-zero status
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`៖អាន `bench.js` នៅក្នុងថត asset វាស់វែង volume របស់ shader ពេលវេលា initialization ពេលវេលា CPU និងពេលវេលា WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`៖export screenshot នៃ stage ម្តងៗតាម `bench.js` ប្រសិនបើ specify `--diff` នឹង output ការ thống kê pixel error
- `webc-3d preview <assetDir> [-p 3200]`៖ កំណើតសេវាកម្មមើលជាមុនពេលវេលាជាក់ស្តែង ដែលមានប្តូរផ្ទៃខាងក្រោយពណ៌ស្រាល/ងងឹត និងបង្ហាញអត្រា frame
- `webc-3d audit <target>`៖ពិនិត្យថត build ឬ URL; មកតាមលំនាំដើមប្រើ headless `chrome` អាចប្រើ `--browser webkit` ដើម្បី run macOS offscreen WebKit ឬ `--browser both` ដើម្បី run headless ទាំង 2 engine; ប្រើ `--paths` ដើម្បី specify ទំព័រ `--viewports` ដើម្បី specify viewport `--wait` ដើម្បី specify រយៈពេលរង់ចាំ (ជា ms) ក្រោយពេល ready; ទំព័រដើមដែលមាន title 3D នឹង verify contrast របស់ glyph ក្រោយពេល outline បញ្ចប់ (URL mode មិនអាច capture កំហុសនៅពេល load ដើមបាន)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` ផ្ទៀងផ្ទាត់ផ្នែក ដោយផ្ទាល់ រំលងការសាងសង់គេហទំព័រ និងការត្រួតពិនិត្យទំព័រ។ បើចង់មើលចលនាតែឯង អាចដំណើរការ `webc-3d preview ui/Captcha3d` រួចចុចលើរូបភាពដើម្បីបម្រាស់ឡើងវិញ។ កម្មវិធី `bench.js` របស់ផ្នែក អាចកំណត់កម្ពស់តាមរយៈ `cssHeight` ហើយបង្កើត byte ឧទាហរណ៍តាមរយៈ `fixture()` នៅក្នុង Bun ដែល `poseMake(data)` នៅក្នុងមែករុយរា ទទួល byte ឧទាហរណ៍នោះ។
- `webc-3d verify <ថត build> <ថត asset...> -o <ថត output>`៖ពិនិត្យមុនពេល deliver grid shader benchmark keyframe និងទំព័រពិត; reuse ប្រព្រឹទ្ធ headless តែមួយ ឬ Safari automation window នៅក្នុង round តែមួយ និង release នៅពេល finish error ឬ receive interrupt signal; មកតាមលំនាំដើមប្រើ headless ទាំង 2 engine `both` (`chrome` + offscreen `webkit`) តែងតែ launch Safari ពិតជា window ពេល explicit specify `--browser safari` ឬ `all` អាច support `WEBC_SAFARI_DRIVER=mcp` ដើម្បី invoke system MCP driver ឬ `WEBC_SAFARI_DRIVER=tp` ដើម្បី verify technology preview ដាច់ដោយឡែក ប្រសិនបើ fail នឹង return non-zero status
- ប្រភពកូដ driver របស់ offscreen `webkit` ស្ថិតនៅ `native/webkit/` ពេល run ដើម ប្រើ `zig cc` ដោយស្វ័យប្រវត្តិ (fallback ជា `/usr/bin/clang`) កុំព្យឺល និង cache នៅ `.cache/webkit-runner`
- នៅពេល Safari ស្វ័យប្រវត្តិមិនទាន់ទទួលស្រុក ឧបករណ៍សាកល្បងទទួលស្រុកដោយមិនត្រូវការអន្តរកម្មតែប៉ុណ្ណោះ; នៅពេលខ្វះសិទ្ធិ ឬតម្រូវការបញ្ចូលពាក្យសម្ងាត់ ផ្តល់កំហុសដោយផ្ទាល់

## ដែនកំណត់ shader

- ប្រើតែ identifier អង់គ្លេស ចំនួនថេរ floating-point decimal និង line comment បើមាន block comment នឹងធ្វើឱ្យការកុម្ភ្រេសបរាជ័យ
- រក្សាឈ្មោះច្រកូ (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`) ឈ្មោះគុណលក្ខណៈ និងសមាសភាព vector
- បន្ទាប់ពីផ្លាស់ប្តូរក្បួនកុម្ភ្រេស ប្រើ `webc-3d check` និង `webc-3d shot --diff` ដើម្បីពិនិត្យការបង្កាត់ និងសមមូលភាពរូបភាព
