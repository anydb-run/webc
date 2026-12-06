# @webc.site/web

ბრაუზერის ნატური DOM-ის მინიმალისტური ოპერაციის პრიმიტივების ბიბლიოთეკა, ვირტუალური DOM-ისა და რუნტაიმის შაბლონების ინტერპრეტაციის ზედმეტი ხარჯის გარეშე.

ყველა ინტერფეისი [Lynx](https://lynxjs.org/)-ის აგების რეჟიმში [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)-ს მიერ ავტომატურად ანაწყოება შესაფერის [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) კვანძის პრიმიტივებზე.

## გამოყენება

დემონსტრაცია [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js)-დან:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// მონტაჟდება მდგომარეობის ზოლი დაწკაპუნებით დასაკოპირებელი მოქმედებით და დაბრუნებულია განმონტაჟების ფუნქცია
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## ინტერფეისები

### კვანძის შექმნა

შემდეგი ფუნქციები ქმნის შესაბამისი ტეგის ელემენტს და, არაცარიელი `cls`-ის გადაცემისას ადგენს `className`-ს:

- `$new(tag, cls)`: ნებისმიერი ტეგის სახელით ელემენტის შექმნა
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`: ხშირად გამოყენებული სემანტიკური კვანძების შექმნა
- `$scroll(cls)`: გადასაწევი კონტეინერის ელემენტის შექმნა
- `$root()`: `document.body`-ს დაბრუნება

### კვანძის ოპერაციები

- `$txt(el, text)`: `textContent`-ის დაცევა; `null` ან `undefined`-ის შემთხვევაში ცარიელი სტრიქონის დაყენება
- `$cls(el, cls)`: ელემენტის `className`-ის ჩასმა
- `$attr(el, key, val)`: ატრიბუტის მნიშვნელობის ჩაწერა; `val` = `true`-ის შემთხვევაში ცარიელი ატრიბუტის ჩაწერა, `false`, `null` ან `undefined`-ის შემთხვევაში ატრიბუტის მოცილება
- `$style(el, style_obj)`: მხარდაჭერს როგორც ინლაინ სტილის სტრიქონს, ისე სტილის ობიექტის პირდაპირ შერწყმას
- `$add(parent, ...child_li)`: ბოლოში მასობრივად ქვეკვანზების დამატება
- `$ins(parent, child, ref)`: ქვეკვანზის ჩასმა `ref` კვანძის წინ (`ref`-ის გამოტოვებისას ბოლოში დამატება)
- `$rm(parent, child)`: მშობელი კვანზიდან მითითებული ქვეკვანზის მოცილება

### მოვლენების დაკვირვება

- `$on(el, evt, fn)`: მოვლენის დაკვირვების დაბმა და განხსნის ფუნქციის დაბრუნება; მრავალპლატფორმურობის ერთიანობისთვის მოვლენის სახელი `tap` ავტომატურად ანაწყოება ბრაუზერის `click`-ზე
- `$esc(fn)`: `document.body`-ზე `keyup`-ის `Escape` ღილაკის დაკვირვება; თუ ფოკუსი ამჟამად `INPUT` ან `TEXTAREA`-შია, ჯერ მიდევნება, სხვა შემთხვევაში `fn()`-ის გაშვება; განხსნის ფუნქციის დაბრუნება

### css და cssLoad

`@webc.site/web/css.js`-დან იმპორტი, დამოუკიდებელი პაკეტირებისა და ონლაინ URL-ით იმპორტირებული კომპონენტებისთვის სტილების ავტომატური მონტაჟისა და დუბლიკატების აღმოფხვრის მიზნით:

- `css(txt, root = document)`: ტექსტის შინაარსის მიხედვით `root`-ში დუბლიკატების აღმოფხვრა; პრიორიტეტულად `CSSStyleSheet`-ისა და `adoptedStyleSheets`-ის მეშვეობით ინექცია, მხარდაჭერის ნაკლის შემთხვევაში `<style>` კვანძში ჩაწერაზე გადასვლა
- `cssLoad(url, doc = document)`: სტანდარტიზებული URL-ის მიხედვით დუბლიკატების აღმოფხვრა, `document.head`-ში `<link rel="stylesheet">`-ის დამატება

### clipWrite

`@webc.site/web/clip.js`-დან იმპორტი, ბრაუზერის `navigator.clipboard.writeText(text)`-ის მისაწოდებლად ტექსტის ჩაწერისთვის.

### scrollBind

`@webc.site/web/scroll.js`-დან იმპორტი:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view`-სა და `inner`-ზე hover-drag ვირტუალური სქროლბარის `bar` / სლაიდერის `si` დაბმვა; `ResizeObserver`-ისა და მიკროდავალების მეშვეობით ზომების ავტომატური სინქრონიზაცია; `[sync, unmount]` კონტროლის კორტეჟის დაბრუნება.
