# Butoane de comutare a limbilor și fereastră de selecție cu derulare virtuală

Integrează lista de limbi `@i18n.site/lang` și, combinând `Box` cu `Scroll`, oferă o experiență de comutare a limbii fără reîncărcare.

După apăsarea butonului, apare mai întâi fereastra `Load`, apoi se încarcă lista de limbi și componenta de derulare. În timpul așteptării, fereastra poate fi închisă; dacă încărcarea eșuează, puteți încerca din nou direct din fereastra pop-up.

## Puncte cheie de integrare

Pentru a personaliza punctul de intrare al aplicației, importați și apelați mai întâi `init(lang_li, from_lang, initial)` din `ui/$i18n/_.js`. `I18n(dom)` utilizează implicit lista de limbi de la rulare. Specificarea lui `code_li` permite limitarea intervalului. La selectare, componenta apelează mai întâi `setLang(code)`, apoi execută opțional `onPick(code)` — un loc potrivit pentru a actualiza adresa.

## Exemplu de utilizare

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descrierea interfeței

- Exportul implicit `I18n(dom, code_li, pop_dom, onPick)`: montează butonul de iconiță de limbă și returnează `unmount()`
- Exportul numit `i18nOpen(pop_dom, code_li, onPick, onClose)` afișează direct fereastra de selecție a limbii și returnează funcția de închidere. De exemplu: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
