# @webc.site/rx

ក្បួនប្រាណ reactive ទំងន់ស្រាលសម្រាប់ functional components ដែលផ្តល់តម្លៃតាមរយៈ array មិនមែន class instance។

ផ្តល់ state container ដែលអាចប្តូរបាន `val` តម្លៃបង្កើតពីប្រភពច្រើន `calc` និង side-effect binding `bind` ក្បួនប្រាណទាំងមូលមានត្រឹម 30 ជួរ ដោយគ្មាន dependency ខាងក្រៅ។

## ការប្រើប្រាស់

ការបង្ហាញមកពី [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js)៖

```js
import { bind, calc, val } from '@webc.site/rx'

// បង្កើតតម្លៃ reactive [អនុគមន៍អាន, អនុគមន៍សរសេរ, អនុគមន៍ចុះឈ្មោះ] និងតម្លៃគណនាបង្កើត
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// ធ្វើឱ្យស្ថាព្រប្តូរ ស្ប៉ាត់តម្លៃបង្កើត និង binding callback
countSet(3)

// លុប side-effect binding និង monitoring បង្កើត
unBind()
stopCalc()
```

## API

### val

`val(init)` បង្កើត state container ហើយផ្តល់តម្លៃបី `[get, set, sub]`៖

- `get()`៖ អានតម្លៃស្ថាព្របច្ចុប្បន្ន
- `set(next)`៖ ប្រើ `Object.is` ដើម្បីត្រួតពិនិត្យភាពស្មើគ្នា; ពេលតម្លៃផ្លាស់ប្តូរ ជូនដំណឹងអ្នកចុះឈ្មោះទាំងអស់ ហើយផ្តល់តម្លៃថ្មី
- `sub(fn)`៖ ចុះឈ្មោះ callback ពេលផ្លាស់ប្តូរ `fn(cur)` ផ្តល់អនុគមន៍លុបចុះឈ្មោះ `() => boolean`

### calc

`calc(dep_li, fn)` បង្កើតតម្លៃ reactive ដែលអាចអានបានប៉ុណ្ណោះ ដោយផ្អែកលើ array ប្រភពអាស្រ័យ ផ្តល់តម្លៃបី `[get, stop, sub]`៖

- `dep_li`៖ បញ្ជីស្ថាព្រអាស្រ័យ ឯកតារៀងទម្រង់ `[get, ..., sub]` ជាប្រភព reactive
- `fn(...values)`៖ អនុគមន៍សុទ្ធ ដែលទទួលតម្លៃបច្ចុប្បន្ននៃប្រភពអាស្រ័យនីមួយៗ ហើយគណនាលទ្ធផលបង្កើត
- `stop()`៖ លុបចុះឈ្មោះគ្រប់ប្រភពអាស្រ័យលើសក្តាលម្តងឯង អាចគេឱ្យពេល component unmount

### bind

`bind(src, fn)` គេឱ្យ `fn(src[0]())` មួយដងជាមួយតម្លៃបច្ចុប្បន្នភ្លាម បន្ទាប់មកចុះឈ្មោះប្តូរក្រោយមក។

ផ្តល់អនុគមន៍លុបចុះឈ្មោះ ដែលអាចចម្លើយជាមួយ cleanup flow នៃ `unmount()` របស់ component។
