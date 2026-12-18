# ផ្គុំប្តូរផ្ទាំងស្លាក (គាំទ្រជ្រុងចូលគ្មានថ្នេរ និងការរក្សាទុក)

មាតិកាបន្ទាត់ tab ឆ្លងកម្មវិធី គាំទ្រការប្ដូរ navigation មិនច្រើន ការរំលោភ tab ក្រាត់តែមួយ និងទិដ្ឋភាព tab ជ្រុក្តិ គ្មានដាស ដែលមាន panel មាតិកា។

## ឧទាហរណ៍ប្រើប្រាស់

```js
const [setVal, setLabels, unmount] = Tab(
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
- `item_li`៖ ប្រវត្តិកំណត់ tab `[[val, label, renderPanel?, labelRender?], ...]` ដែល `label` ជានិច្ចជា string ហើយ `labelRender(btn)` ប្រើសម្រាប់ភ្ជាប់មាតិកាផ្ទាល់ខ្លួនក្នុង button
- `active_val`៖ តម្លៃធាតុដែលជ្រើសរើសជាធម្មតា
- `onChange(val)`៖ អនុគមន៍ឆ្លើយតបពេលធាតុដែលជ្រើសរើសប្រែប្រួល
- `store_key`៖ ឈ្មោះគន្លឹះជម្រើសសម្រាប់រក្សាទុកទិន្នន័យក្នុង `localStorage`
- ត្រឡប់ `[setVal, setLabels, unmount]`៖ អនុគមន៍ប្ដូរដោយសកម្ម អនុគមន៍ធ្វើសម្រេច tab text តាមទីតាំង `setLabels([label, ...])` និងអនុគមន៍សម្អាត
