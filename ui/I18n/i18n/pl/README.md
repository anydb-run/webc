# Przycisk przełączania języka i okno dialogowe wyboru z wirtualnym przewijaniem

Integruje listę języków z `@i18n.site/lang`, łączy `Box` i `Scroll`, zapewniając przełączanie języka bez odświeżania strony.

Po kliknięciu przycisku najpierw pojawia się `Load`, a następnie ładowana jest lista języków i komponent przewijania. W trakcie oczekiwania można to zamknąć, a w przypadku niepowodzenia ładowania spróbować ponownie w wyskakującym oknie.

## Kluczowe punkty integracji

Własna aplikacja powinna najpierw zaimportować i wywołać `init(lang_li, from_lang, initial)` z `ui/$i18n/_.js`. `I18n(dom)` domyślnie korzysta z listy języków w czasie wykonania. Określenie `code_li` pozwala ograniczyć zakres. Po wybraniu komponent najpierw wywołuje `setLang(code)`, a następnie opcjonalny `onPick(code)` – odpowiednie miejsce do aktualizacji adresu.

## Przykład użycia

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Opis interfejsu

- Domyślny eksport `I18n(dom, code_li, pop_dom, onPick)`: montuje przycik ikony języka i zwraca `unmount()`
- Eksport nazwany `i18nOpen(pop_dom, code_li, onPick, onClose)` bezpośrednio wyświetla okno wyboru języka i zwraca funkcję zamykającą. Na przykład `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
