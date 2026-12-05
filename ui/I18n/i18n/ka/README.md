# მრავალენოვანი გადართვის ღილაკი და ვირტუალური სვლის შერჩის პოპ-აპ ფანჯარა

ინტეგრირეთ `@i18n.site/lang` ენების სია და გამოიყენეთ `Box` და `Scroll` გვერდის გადატვირთვის გარეშე ენის შეცვლის გამოცდილებისთვის.

## გამოყენების მაგალითი

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ინტერფეისის აღწერა

- დეფოლტურად ექსპორტდება `I18n(dom, code_li, pop_dom, onPick)`：ამაგრებს ენის ღილაკის იკონას და აბრუნებს `unmount()`-ს
- დაასახელეთ და ექსპორტირებული ფუნქცია `i18nOpen(pop_dom, code_li, onPick, onClose)`：პირდაპირ გახსნის ენის არჩევის ფანჯარას
