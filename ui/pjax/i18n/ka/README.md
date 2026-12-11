# განახლების გარეშე SSG გვერდის რბილი გადასვლა და მარტოხელა კუნძულის ცხოვრების ციკლი

`ui/link`-ისა და Fetch + DOMParser-ზე დაფუძნებული პროგრესული გაძლიერების PJAX-მექანიზმი (მხოლოდ ვებ-გარემოში): ავტომატურად იღებს იმავე წყაროს სამიზნე HTML-ს, სინქრონიზირებს head-ის სტილებსა და მოთხოვნის მიხედვით მოდულების სკრიპტებს, აწარმოებს ძველი გვერდის მარტოხელა კუნძულის განდევნას და ახალი გვერდის მარტოხელა კუნძულის მიმაგრებას.

## გამოყენების მაგალითი

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## ექსპორტის ინტერფეისი და კონფიგურაციის მუდმივები

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` ფორმატით კონფიგურაციის გადაცემა (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), დაბრუნება: `[go, unmount]`
- `pjaxHook(key, mountFn)`: მრავალ შესასვლელ Bundle-ში იდემპოტენტური რეგისტრაცია გვერდის მარტოხელა კუნძულის მიმაგრების კოლბექისთვის `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: პროგრამული გზით საიტის შიგნით განახლების გარეშე გადასვლის ინიცირება
