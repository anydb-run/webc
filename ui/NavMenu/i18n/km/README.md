# NavMenu ម៉ឺនុយនាំផ្លូវខាងលើប្រភេទឆ្លើយតប

ទម្រង់ desktop បង្ហាញ link ណាវីហ្គេស្យុងរាងធូបសករា ដាច់ដោយឡែកគ្នាតាមផ្តាច់ទិស (ប្រើ `.BtnP` របស់ `Btn` វិញ មានកម្ពស់ និងស្ថានភាពស្រដៀង `.BtnC` ខាងស្តាំ ធុ្លាបច្ចុប្បន្ន `.A` ដាក់ស្លុកស្រមោលច្រែះ) ពេលទំហំ viewport `<= 700px` បិទដោយស្វ័យបរិវត្តជាក្តារ button រាងមូល ពេលចុចជាដំបូង ផ្ទុក `ui/Side` ណាវីហ្គេស្យុងបាងមាសតាមតម្រូវការ រួមទាំងគាំទ្រការ hydrate ជាជំហាន និងការ render ទម្រង់ស្តាទិចសម្រាប់បញ្ជី link HTML `<a>`។

## ចំណុចសំខាន់នៃការបញ្ចូល

ហៅ `NavMenu(dom, pop_dom?, onPick?)` ដើម្បី mount ត្រឡប់ `[init, setActive, unmount]`។ ប្រើ `init(items, active?)` កំណត់ link និងទំព័របច្ចុប្បន្នក្នុងពេលតែមួយ គ្រប់ធុ្លាត្រូវបាន `[label, href]` ប៉ុណ្ណោះ។ ទំព័របច្ចុប្បន្នអាចដាក់អាសយដ្ឋាន link ឬ index ចាប់ពី 0 បើមិនបានដាក់ ប្រើការជ្រើសម្តងមុន។ ប្តូរទំព័របច្ចុប្បន្នដាច់ដោយឡែក ប្រើ `setActive(key)`។

ណាវីហ្គេស្យុង desktop និងបាងមាស mobile ប្រើរួមគ្នា `onPick(href, index, label)` ដែលជា option មិនត្រូវការត្រឡប់។ បើបានដាក់ callback កម្មវិធី ប្រើវាដើម្បីប្តូរទំព័រ។ ណាវីហ្គេស្យុងស្តាទិច ហៅ `navMenuHydrate` ដើម្បីកំណត់ link ដែលមានស្រាប់ ពេល unmount ហៅ cleanup function ដែលត្រឡប់មក។

## របៀបប្រើ

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// ការបង្ហាញតាមខាងក្រាហ្វិក
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['ទំព័រដើម', '/zh/'],
  ['ឯកសារ', '/zh/doc/dev'],
  ['សមាសភាគ', '/zh/ui/']
], '/zh/')

// SSG HTML ស្ថិតស្ថេរ បង្ហាញតាមជំហាន (រក្សាស្លាក `<a>` បង្ហាញដោយផ្ទាល់សម្រាប់ SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## លក្ខណៈពិសេស

- `.NavList > .NavLink.BtnP` នៅផ្នែកផ្ទៃតុ និង `.NavDrawer > .NavLink` នៅក្នុងថតទាញទូរស័ព្ទចល័ត ប្រើស្ថានភាពរួមតែមួយ
- រចនាបថតំណនៅផ្នែកផ្ទៃតុមកពី `.BtnP` ទាំងស្រុង ដោយគ្មានស៊ុមខាងក្រៅបន្ថែមទេ គែមខាងឆ្វេងស្ថិតនៅជួរតែមួយជាមួយមាតិកាទំព័រ `.PageW` ហើយមិនត្រូវការការបំប៉នដោយរឹមខាងក្រៅអវិជ្ជមានទេ
- គាំទ្រទាំងការបង្ហាញដោយផ្ទាល់តាម SSG ជាមុន និងការបង្ហាញតាមខាងក្រាហ្វិក Web

## ប៉ារ៉ាម៉ែត និងការនាំចេញ

- ការនាំចេញលំនាំដើម `NavMenu(dom, pop_dom = null, onPick = null)` ត្រឡប់មកវិញ `[init, setActive, unmount]`។ ប៉ារ៉ាម៉ែត `pop_dom` គឺជាកំប៉ុង mount បង្គីក mobile បើមិនបានបញ្ជាក់ ប្រើ node ឫសម៉ឺនុយ។
- `init(items, active = ការជ្រើសរើសមុន)` កំណត់បញ្ជី link និងធាមុខបច្ចុប្បន្ន។ ធាមុខនីមួយៗជា `[label, href]` ហើយ `active` អាចបញ្ជូន URL ឬ index ចាប់ពី 0។
- `setActive(indexOrHref)` ធ្វើបច្ចុប្បន្នភាពធាមុខបច្ចុប្បន្ន និងបិទបង្គីក mobile។ `onPick(href, index, label)` កើតឡើងពេលចុចនៅ desktop ឬបង្គីក មុនពេល callback កើតឡើង បានធ្វើបច្ចុប្បន្នភាពធាមុខបច្ចុប្បន្ន ហើយរារាំង navigation ដើម។
- ការនាំចេញមានឈ្មោះ `navMenuHydrate(root, pop_dom = $root(), onPick = null)`៖ គ្រប់គ្រង `.NavMenu` ដែលបាន pre-render រួចហើយ ប៉ារ៉ាម៉ែត `pop_dom` លំនាំដើមជា node ឫសទំព័រ ត្រឡប់មកវិញមុខងារ unmount។ បើខ្វះ button ឬបញ្ជី ត្រឡប់មកវិញមុខងារ no-op។
