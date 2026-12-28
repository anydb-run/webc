# Daug kalbų perjungimo mygtukas ir virtualaus slankiojimo pasirinkimo langas

Integruojamas `@i18n.site/lang` kalbų sąrašas, derinant `Box` ir `Scroll` – suteikiama kalbų keitimo patirtis be atnaujinimo.

Paspaudus mygtuką pirmiausia atsiveria `Load`, po to įkeliamas kalbų sąrašas ir slankiojimo komponentas. Laukimo metu langą galima uždaryti, o įkėlimui nepavykus – bandyti dar kartą iššokančiame lange.

## Integravimo pagrindai

Nustatytą programėlės įėjimo tašką pirmiausia importuokite iš `ui/$i18n/_.js` ir iškvieskite `init(lang_li, from_lang, initial)`. `I18n(dom)` pagal numatymą naudoja paleidimo metu turimą kalbų sąrašą. Nurodžius `code_li` galima apriboti apimtį. Pasirinkus komponentas pirmiausia iškviečia `setLang(code)`, o tada vykdo neprivalomą `onPick(code)` – čia patogu atnaujinti adresą.

## Naudojimo pavyzdys

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Interfeiso aprašymas

- Numanomas eksportas `I18n(dom, code_li, pop_dom, onPick)`: prijungia kalbos ikonos mygtuką ir grąžina `unmount()`
- Pavadintas eksportas `i18nOpen(pop_dom, code_li, onPick, onClose)` tiesiogiai atidaro kalbų pasirinkimo langą ir grąžina uždarymo funkciją. Pavyzdžiui: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
