# ការកែសម្រួលទំហំអក្សរតាមស្វ័យប្រវត្តិ

ប្រើ canvas offscreen វាស់វែង និង dynamic programming បំបែកជួរ ដើម្បីគណនាទំហំអក្សរដែលមានតុល្យភាព និងសមស្របនឹង width របស់ container ដោយស្វ័យប្រវត្តិ ដោយមិនមាន DOM reflow ទេ។

## ចំណុចសំខាន់ក្នុងការបញ្ចូល

បង្ហាញតាមលំនាំដើម `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`។ ត្រលប់វាត់ `[sync, stop]`។ ពេលផ្តល់ `prop` នឹងសរសេរទៅ CSS variable ដែលបានបញ្ជាក់ (ឧ. `'--hero-size'`) បើមិនផ្តល់ នឹងសរសេរផ្ទាល់ទៅ `fontSize`។

មូលដ្ឋានផ្នែកនឹងគណនាម្តងមួយភ្លាមនៅពេល mount ហើយប្រើប្រាស់ `watchLayout` ពី `dom/resize.js` ដើម្បី observe `ResizeObserver` ទាំង `document.fonts.ready` និង `loadingdone` ក្នុងពេលតែមួយ; បន្ទាប់ពីប្តូរអក្សរ ឬភាសា ត្រូវ invoke `sync()` ដើម្បី refresh។ ខណៈដែលមាតិកាទទេ ឬទទឹង container ជា `0` នឹង skip ការ update។ ការ invoke `stop()` នឹង disconnect observer និង clear inline style ឬ variables ដែលបាន write។

ច្បាប់ចូល (entry) បូកស្វាយ (pure algorithm) `ui/textFit/fit.js` មិនពឹងផ្អែកលើ DOM ទេ អាច import ដោយឡែក ហើយ reuse នៅពេល test ឬ build។

## ឧទាហរណ៍នៃការប្រើប្រាស់

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// ធ្វើ trigger ដោយដៃ បន្ទាប់ពីអត្ថបទផ្លាស់ប្តូរ
sync()
// ធ្វើ clean up នៅពេល unmount
stop()
```

## ប៉ារ៉ាម៉ែត្រ និងតម្លៃត្រលប់វាត់

- `el`៖ ធាតុអក្សរដែលត្រូវការកែសម្រួលទំហំអក្សរតាមស្វ័យប្រវត្តិ
- `min_size = 16`៖ ទំហំអក្សរអប្បបរមា (px)
- `max_size = 26`៖ ទំហំអក្សរអតិបរមា (px)
- `prop = ''`៖ ឈ្មោះ CSS variable គោលដៅ បើទទេ នឹងសរសេរទៅ `el.style.fontSize`
- `max_lines = 4`៖ ចំនួនជួរអក្សរអតិបរមាដែលអនុញ្ញាត
- ត្រលប់វាត់ `[sync, stop]`៖ អនុភាព (function) គណនាឡើងវិញដោយដៃ និងអនុភាព clean up ដែលមានលក្ខណៈ idempotent
