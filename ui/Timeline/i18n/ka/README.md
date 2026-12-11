# წლების მიხედვით დაჯგუფებული თარიღის ბარათების დროის ხაზის ნავიგაცია

ბლოგის სტატიების სიისა და ვერსიების ჟურნალისთვის განკუთვნილი, მდგარი წლების დროის ხაზის ნავიგაცია. დესკტოპზე წარმოდგენილია გარე ჩრდილის გარეშე თხევადი მინის ბარათებითა და `3px double` შერჩევის ჩარჩოთი; მობილურზე (`<= 860px`) ავტომატურად შეკუმშულია ჰორიზონტალურ, მიმაგრებულ სრიალსა და `Side` სრული არქივის ჩასაღრმავებელ საფართან. მხარს უჭერს CSR-რენდერინგსა და SSG-სტატიურ ჰიდრატაციას.

## გამოყენების მაგალითი

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ბლოგი',
  [['2026', [['ძრავის გამოშვება', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// პროგრესული ჰიდრატაციის სტატიური DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## პარამეტრები და ექსპორტი

- დეფოლტური ექსპორტი `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: აბრუნებს `{ setGroups, setActive, setTitle, unmount }`
- დასახელებული ექსპორტი `timelineHydrate(root, pop_dom, onPick)`: ცენტრში ათავსებს მობილურზე გამოსაჩენ ბარათს და ათრევს არქივის ჩასაღრმავებელ საფარს გააქტიურების ღილაკზე; აბრუნებს გაუქმების ფუნქციას
