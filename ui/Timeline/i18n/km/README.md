# ការណាវីហ្គេតខ្សែពេលវេលាកាតកាលបរិច្ឆេទតាមក្រុមឆ្នាំ

បញ្ជីកាតកាលបរិច្ឆេទបែងចែកតាមឆ្នាំ សម្រាប់បញ្ជីអត្ថបទប្លុក និងកំណត់ហេតុកំណែ លើកុំព្យូទ័រតុវាជាបន្ទះចង្កៀងជាប់ខ្នង ហើយនៅលើអេក្រង់ចង្អៀត (`<= 860px`) វាប្រែជាបញ្ជីធម្មតាដែលមានទទឹងស្មើទំព័រ ដោយគាំទ្រការរ៉េនឌ័រ CSR និងការស្តីមហ៊ីដ្រាស្យុងស្តាទិក SSG។

## ឧទាហរណ៍ប្រើប្រាស់

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ប្លុក',
  [['2026', [['ការចេញម៉ាស៊ីន', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// ស្តីមហ៊ីដ្រាស្យុង DOM ស្តាទិកជាបន្តបន្ទាប់ (ដាក់បញ្ជីរំលងស្លាក)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## ប៉ារ៉ាម៉ែត្រ និងការនាំចេញ

- នាំចេញជាមូលដ្ឋាន `Timeline(dom, title, group_li, onPick, extraRender)`៖ ត្រឡប់ `{ setGroups, setActive, setTitle, unmount }`
- នាំចេញតាមឈ្មោះ `timelineHydrate(root)`៖ ស្តីមហ៊ីដ្រាស្យុងបញ្ជីរំលង `.TagFilter` ដែល SSR បញ្ចេញត្រង់ ទៅជា `ui/TagFilter` លាក់កាតមិនត្រូវគ្នានិងឆ្នាំទទេតាម `data-tag` របស់កាត ត្រឡប់អនុគមន៍ដកចេញ
