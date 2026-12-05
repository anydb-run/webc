# @webc.site/lynx

React-ის გარეშე [Lynx](https://lynxjs.org/) ელემენტების დაბალი დონის PAPI ინკაფსულაციისა და ორ-გაშვსი მრავალენოვანი მისი ჩარჩოს ბიბლიოთეკა.

ელიმენტების პრიმიტივებს აძლევს, რომელთა სინატივენი შესაბამისია [@webc.site/web](https://www.npmjs.com/package/@webc.site/web)-ის სინატივს, რაც ერთსა და იმავე კომპონენტის კოდს საშუალებას აძლევს ჩარჩოს რანტაიმ-შტრატის გარეშე პირდაპირ `main.lynx.bundle`-ად შესწეროს.

## გამოყენება

დემონსტრაცია მომავალია [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js)-დან:

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// კროს-პლატფორმული რაიმის-მერვედი ხედ Lynx გვერდის ფესვ ელიმენტზე განთავსება
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

მთავარი და ფონური გაშვსები საწყის ეტაპზე შესაბამისად აკავშირებს `mtsI18nBind`-ს, `btsI18nBind`-სა და `eventDispatch`-ს, რათა რენდერინგი და საჭიროებისას მონაცემების მიღება შესრულდეს:

```js
globalThis.__webcEvent = eventDispatch
```

## ინტერფეისი

### ელიმენტებისა და მოვლენების პრიმიტივები

ნაგულისხმობი შესვლა ექსპორტირებს Web-ის სინატივთან შესაბამის პრიმიტივთა სიმულას:

- ელიმენტის შექმნა: `$new`, `$div`, `$b`, `$span`, `$a` (მეშვერი `__CreateView` / `__CreateText` / `__CreateElement`-ზე), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) და `$root()`
- ელიმენტის განახლება: `$txt(el, text)` (შიგნით `WeakMap`-ის საშუალებით `__CreateText` და `__CreateRawText` მხარდამჭერებად, მიკროტაქსის განახლებაში შეერთებული), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- მოვლენების მექანიზმი: `$on(el, evt, fn)` ნიშნოსა და უკუქმედების სიმულას საფუძველზე მრავალკანალურად მისმენს `__AddEvent`-ს (`click` მეშვერი `tap`-ზე); `eventDispatch(token, evt_data)` გლობალური შესვლიდან გადაუშვებს და წარმოქმნის რეგისტრირებულ უკუქმედებებს
- სუფთა სივრცის სიკეთე: `$esc()` აბრუნებს ცარიელ ოპერაციის გათავისუფლების ფუნქციას, რაც ბიზნეს-ლოგიკას საშუალებას აძლევს პირობის გარეშე გამოიწვიოს

### გვერდის ცხოვრების ციკლი და განახლება

იმპორტი `@webc.site/lynx/page.js`-დან:

- `pageInit(page)`: ფიქსირებს გვერდის ფესვ ელიმენტს `PAGE` და `__GetElementUniqueID` იდენტიფიკატორს
- `renderFlagSet(flag)`: აღნიშნავს, ხომ არ არის პირველი ჩარჩოს სინქრონული რენდერინგის ფაზაში; ამ პერიოდში დამატებითი მიკროტაქსის განახლება არ ითვლება
- `flushSchedule()` / `flushNow()`: მიკროტაქსით აერთიანებს რამდენიმე DOM პრიმიტივის ცვლილებას და ერთიანად იწვევს `__FlushElementTree`-ს

### ორ-გაშვსი ენის პაკეტის მისი ჩარჩო

იმპორტი `@webc.site/lynx/bridge.js`-დან (კონსტანტების სახელები `MSG_I18N_LOAD`, `MSG_I18N_DATA` განსაზღვრულია `const.js`-ში):

- `mtsI18nBind(onMessage, i18nApply)`: მთავარ გაშვსზე `webc:i18n:data`-ს სმენს; ენის პაკეტის მიღების შემდეგ რანტაიმ ქაშში ჩაწერს და გვერდის განახლებას წარმოქმნის
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: ფონურ გაშვსზე `webc:i18n:load`-ს სმენს; `lang_map`-ის მიხედვით მოითხოვს შესაბამის ენის კომპაქტურ JSON პაკეტს და მთავარ გაშვსზე უკან აგზავნის

### clipWrite

იმპორტი `@webc.site/lynx/clip.js`-დან; `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`-ის საშუალებით სტუმარში კლიპბორდის კონტენტს წერს.

### scrollBind

იმპორტი `@webc.site/lynx/scroll.js`-დან:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view`-ის სქროლის მიმართულებას მისწრაფებს და სისტემური სქროლბარს ფარავს; `scroll` და `contentsizechanged` მოვლენებს სმენს სლაიდერის პოზიციისა და გამჭვირვალეობის სინქრონიზაციისთვის; ბრუნავს `[sync, unmount]`-ს.
