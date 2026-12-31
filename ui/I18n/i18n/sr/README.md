# Дугме за преbacivanje jezika i prozor za izbor putem virtuelnog skrolovanja

Integriše spisak jezika iz `@i18n.site/lang` i, u kombinaciji sa `Box` i `Scroll`, omogućava prebacivanje jezika bez osvežavanja stranice.

Након клика на дугме прво се отвара `Load`, а затим се учитавају списак језика и компонента за померање. Током чекања прозор се може затворити, а у случају неуспеха учитавања покушај се може поновити у самом прозору.

## Кључне тачке интеграције

За приступ прилагођеној апликацији, прво из `ui/$i18n/_.js` увезите и позовите `init(lang_li, from_lang, initial)`. `I18n(dom)` по основи користи списак језика у време покретања. Дефинисањем `code_li` може се ограничити опсег. При избору компонента прво позива `setLang(code)`, а затим извршава опционални `onPick(code)` — погодан момент за ажурирање адресе.

## Primer upotrebe

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Opis interfejsa

- Podrazumevano izvozi `I18n(dom, code_li, pop_dom, onPick)`: montira dugme sa ikonom jezika i vraća `unmount()`
- Именовани извоз `i18nOpen(pop_dom, code_li, onPick, onClose)` директно отвара прозор за избор језика и враћа функцију за затварање. На пример: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
