# ប្រអប់ស្រាលរបាររុញសិប្បនិម្មិត overlay ចុងទាំងពីរ

លាក់របាររុញដើម ហើយគូរស្លាបទាញស្វ័យប្រវត្តិលើអ័ក្សឈរ និងអ័ក្សដេក ឆបគ្នាជាមួយ Web និង Lynx `scroll-view`។

## ឧទាហរណ៍ការប្រើ

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## ប៉ារ៉ាម៉ែត្រ និងតម្លៃត្រឡប់

- `dom`៖ ក្បាលផ្ទុកខាងក្រៅដែលកំណត់ទובה ឬកំណត់ទទឹង
- `axis`៖ ទិសរុញ  `'v'` (ឈរ) ឬ `'h'` (ដេក)
- `cls`៖ ឈ្មោះក្រុមរចនាបទបន្ថែម
- ត្រឡប់ `[inner, unmount, sync]`៖ កង់ខាងក្នុង, អនុគមន៍ដោះកសាត់ និងអនុគមន៍គណនាទំហំម្តងទៀត
