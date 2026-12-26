# Kitufe cha kubadilisha lugha na dirisha la pop-up la kuchagua kupitia kuzungusha kwa kidijitali

Jumuisha orodha ya lugha ya `@i18n.site/lang`, kwa kuunganisha `Box` na `Scroll` ili kutoa uzoefu wa kubadilisha lugha bila kupakia upya.

Baada ya kubofya kitufe, kwanza `Load` hujitokeza, kisha orodha ya lugha na kipengele cha kuteleza hukaliwa. Unaweza kufunga wakati wa kusubiri; ikiwa kupakia kumeshindikana, unaweza kujaribu tena ndani ya dirisha linalojitokeza.

## Vipengele vya Muunganisho

Kwenye kilele cha programu iliyobinafsishwa, kwanza ingiza kutoka `ui/$i18n/_.js` na kuita `init(lang_li, from_lang, initial)`. `I18n(dom)` hutumia orodha ya lugha ya wakati wa uendeshaji kwa chaguo-msingi. Ukiweka `code_li`, unaweza kuamua kikomo cha masafa. Wakati wa kuchagua, kipengele kwanza huita `setLang(code)`, kisha hutekeleza `onPick(code)`; hii inafaa kusasisha anwani hapa.

## Mfano wa matumizi

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Maelezo ya kiolesura

- Kwa default, inatoa `I18n(dom, code_li, pop_dom, onPick)`: huunganisha kitufe cha ishara ya lugha na kurudisha `unmount()`
- Utoaji wenye jina `i18nOpen(pop_dom, code_li, onPick, onClose)` hujitokeza moja kwa moja na dirisha la kuchagua lugha na kurejesha utendaji wa kufunga. Kwa mfano `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
