# Mitmekeelse vahetamise nupp ja virtuaalse kerimise valikupop-up

Integreerige `@i18n.site/lang` keelte loend, kasutades koos `Box` ja `Scroll` värskendamata keele vahetamise kogemuse saavutamiseks.

Pärast nuppu klõpsamist kuvatakse esmalt `Load`, seejärel laaditakse keelte loend ja kerimiskomponent. Ootamise ajal on võimalik sulgeda ning laadimise ebaõnnestumisel saab hüpikaknas uuesti proovida.

## Liidestuse põhipunktid

Kohandatud rakenduse käivituspunktis tuleb impordida ja kutsuda funktsiooni `init(lang_li, from_lang, initial)` failist `ui/$i18n/_.js`. `I18n(dom)` kasutab vaikimisi käitusajal kehtivat keelte loendit. Parameetriga `code_li` saab ulatust kitsendada. Valimisel kutsub komponent esmalt `setLang(code)`, seejärel valikulise `onPick(code)`; siin on sobiv aadressi uuendada.

## Kasutusnäide

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Liideseseletus

- Vaikimisi eksport `I18n(dom, code_li, pop_dom, onPick)`: kinnitab keeleikooni nupu ja tagastab `unmount()`
- Nimetatu väljund `i18nOpen(pop_dom, code_li, onPick, onClose)` kuvab otse keele valimise akna ja tagastab sulgemisfunktsiooni. Näiteks: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
