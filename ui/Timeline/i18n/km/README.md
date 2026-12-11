# ការណាវីហ្គេតខ្សែពេលវេលាកាតកាលបរិច្ឆេទតាមក្រុមឆ្នាំ

ខ្សែពេលវេលាតាមឆ្នាំដែលជាប់ខាងលើ សម្រាប់បញ្ជីអត្ថបទប្លុក និងកំណត់ហេតុកំណែ លើកុំព្យូទ័រតុវិញ្ញាណវាត្រូវបានបង្ហាញជាកាតកែវរាវដែលគ្មានស្រមោលខាងក្រៅ ព្រមទាំងក្រឡាចត្រង្គជ្រើសរើសប្រភេទ `3px double` ចំណែកលើឧបករណ៍ចល័ត (`<= 860px`) វាត្រូវបានបង្រួមដោយស្វ័យប្រវត្តិទៅជាខ្សែរអិលផ្ដេកដែលជាប់នឹងគែម ព្រមទាំងប្រើប្រាស់ទូស្តុកទាំងមូល `Side` ដែលគាំទ្រទាំងការរ៉េនឌ័រ CSR និងការហាយដ្រាតស្ថិតស្ថេរ SSG។

## ឧទាហរណ៍ប្រើប្រាស់

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ប្លុក',
  [['2026', [['ការចេញម៉ាស៊ីន', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// ការហាយដ្រាត DOM ស្ថិតស្ថេរជាបន្តបន្ទាប់
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## ប៉ារ៉ាម៉ែត្រ និងការនាំចេញ

- ការនាំចេញស្តង់ដារ `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`៖ ត្រឡប់ `{ setGroups, setActive, setTitle, unmount }`
- ការនាំចេញតាមឈ្មោះ `timelineHydrate(root, pop_dom, onPick)`៖ រៀបចំកាតដែលត្រូវបានសម្គាល់នៅចំកណ្ដាលសម្រាប់ឧបករណ៍ចល័ត និងភ្ជាប់ទូស្តុកទៅនឹងប៊ូតុងបង្កើត ហើយត្រឡប់អនុគមន៍ដោះចេញ
