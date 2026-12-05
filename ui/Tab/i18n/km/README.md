# មូលដ្ឋានប្ដូរទំព័រស្លាក (គាំទ្រផ្ទាំងជម្រើស និងការរក្សាទុកទិន្នន័យក្នុងម៉ាស៊ីន)

មូលដ្ឋានរបារស្លាកឆ្លងវេទិកា គាំទ្រការប្ដូរស្លាកនាំផ្លូវសុទ្ធ និងទិដ្ឋភាពទំព័រស្លាកដែលមានផ្ទាំងមាតិកា។

## ឧទាហរណ៍ប្រើប្រាស់

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## ប៉ារ៉ាម៉ែត្រ និងតម្លៃត្រឡប់

- `dom`៖ ភ្ជាប់ថ្នាំងម្ចាស់
- `item_li`៖ អារេកំណត់រចនាសម្ព័ន្ធស្លាក `[[val, label, renderPanel?], ...]` ដែលក្នុងនោះ `label` គាំទ្រខ្សែអក្សរ ឬអនុគមន៍
- `active_val`៖ តម្លៃធាតុដែលជ្រើសរើសជាធម្មតា
- `onChange(val)`៖ អនុគមន៍ឆ្លើយតបពេលធាតុដែលជ្រើសរើសប្រែប្រួល
- `store_key`៖ ឈ្មោះគន្លឹះជម្រើសសម្រាប់រក្សាទុកទិន្នន័យក្នុង `localStorage`
- ត្រឡប់ `[setVal, unmount]`៖ អនុគមន៍ប្ដូរដោយសកម្ម និងអនុគមន៍សម្អាត
