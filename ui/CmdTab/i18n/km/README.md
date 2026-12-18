# ផ្ទាំងប្ដូរបញ្ជាពីប្រភពច្រើន

ផ្ទាំងបង្ហាញបញ្ជាស្មុគស្មាញដែលរួមបញ្ចូល `Tab`、`Select`、`Code` និង `store` ដោយគាំទ្រការបញ្ចូលជម្រើសបញ្ច្រាមក្នុងចំណងជើងស្លាក ការតភ្ជាប់ផលលទ្ធផលបញ្ជាតាមពេលវេលាជាក់ស្ដែង និងការរក្សាទុកការកំណត់ផ្ទាល់ខ្លួនយូរអង្វែង។

## ឧទាហរណ៍ប្រើប្រាស់

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'អនឡាញ',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'មូលដ្ឋាន',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## ប៉ារ៉ាម៉ែត្រ និងតម្លៃត្រឡប់

- `dom`៖ ថ្នាំងដែលត្រូវភ្ជាប់
- `tab_li`៖បញ្ជីកម្រងផ្ទាំង `[val, label, opt_li, renderCmd, code_lang, opt_store_key]` ដែល `opt_li` ជាបញ្ជីកម្រង `[[value, label, meta?], ...]`
- `active_val`៖ តម្លៃគន្លឹះស្លាកដែលត្រូវបានសកម្មជាលំដាប់ដើម
- `store_key`៖ គន្លឹះជម្រើសសម្រាប់រក្សាទុកការជ្រើសរើសស្លាកយូរអង្វែង
- ត្រឡប់ `[setLabels, refresh, unmount]`៖ ធ្វើបច្ចុប្បន្នភាពចំណងជើងស្លាកដោយឌីណាមិក បង្ខំឱ្យធ្វើបច្ចុប្បន្នភាពខ្លឹមសារបញ្ជា និងផ្ដល់អនុគមន៍ដកចេញ និងសម្អាត
