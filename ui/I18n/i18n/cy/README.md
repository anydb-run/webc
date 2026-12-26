# Botwm newid iaith a ffenest pop-up dewis sgrolio rhithiol

Integreiwch restr iaith `@i18n.site/lang`, gan gyfuno `Box` a `Scroll` i ddarparu profiad newid iaith heb adnewyddu.

Ar ôl clicio ar y botwm, mae `Load` yn ymddangos yn gyntaf, ac yna caiff y rhestr ieithoedd a'r gydran sgrolio eu llwytho. Gellir ei chau tra'n aros, ac os methu'r llwytho, gellir ailgeisio o fewn y ffenestr bop-up.

## Pwyntiau integreiddio

Mae porthmynediad ap addasol yn mynfyddo o `ui/$i18n/_.js` ac yn galw `init(lang_li, from_lang, initial)` yn gyntaf. Defnyddia `I18n(dom)` rhestr ieithoedd yr amser rhedeg yn ddiofyn. Gall nodi `code_li` gyfyngu'r cwmpas. Pan ddewisir, mae'r gydran yn galw `setLang(code)` yn gyntaf, ac yna'n gweithredu'r `onPick(code)` dewisol; mae hyn yn addas ar gyfer diweddaru'r cyfeiriad yma.

## Enghraifft o ddefnydd

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Disgrifiad o'r rhyngwyneb

- Arfynhwysiad rhagosodedig `I18n(dom, code_li, pop_dom, onPick)`: mowntio botwm eicon iaith ac yn dychwelyd `unmount()`
- Mae allforiad enwedig `i18nOpen(pop_dom, code_li, onPick, onClose)` yn agor ffenestr dewis ieithoedd yn uniongyrchol ac yn dychwelyd ffwythiant cau. Er enghraifft `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
