# Gumb za prebacivanje jezika i iskačući prozor za odabir putem virtualnog pomicanja

Integrira popis jezika iz `@i18n.site/lang` te, u kombinaciji s `Box` i `Scroll`, omogućuje prebacivanje jezika bez osvježavanja stranice

Nakon pritiska na gumb najprije se otvori skočni prozor `Load`, a zatim se učitaju popis jezika i komponenta za pomicanje. Tijekom čekanja može se zatvoriti, a u slučaju neuspjelog učitavanja pokušaj se može ponoviti iz skočnog prozora.

## Ključne točke integracije

Za prilagođeni ulaz u aplikaciju najprije uvezite i pozovite `init(lang_li, from_lang, initial)` iz `ui/$i18n/_.js`. `I18n(dom)` po zadani koristi popis jezika tijekom izvršavanja. Zadanjem `code_li` može se ograničiti raspon. Pri odabiru komponenta najprije poziva `setLang(code)`, a zatim izvršava opcionalni `onPick(code)`, što je prikladno za ažuriranje adrese.

## Primjer uporabe

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Opis sučelja

- Zadani izvoz `I18n(dom, code_li, pop_dom, onPick)`: pričvršćuje gumb s ikonom jezika i vraća `unmount()`
- Nazivani izvoz `i18nOpen(pop_dom, code_li, onPick, onClose)` izravno otvara prozor za odabir jezika i vraća funkciju za zatvaranje. Na primjer `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
