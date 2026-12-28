# Mga button para sa pagpapalit ng wika at popup para sa pagpili gamit ang virtual scrolling

Isinama ang listahan ng wika ng `@i18n.site/lang`, at pinagsama ang `Box` at `Scroll` upang magbigay ng karanasan sa pagpapalit ng wika nang walang refresh.

Pagkatapos i-click ang button, unang lalabas ang `Load`, saka i-load ang language list at ang scroll component. Puwedeng isara habang naghihintay; kung mabigo ang pag-load, puwedeng subukang muli sa loob ng popup.

## Mga Pangunahing Punto sa Pag-integrate

Sa custom na entry point ng app, i-import muna mula sa `ui/$i18n/_.js` at tawagin ang `init(lang_li, from_lang, initial)`. Ang `I18n(dom)` ay gumagamit sa default na runtime language list. Puwedeng limitahan ang saklaw sa pamamagitan ng pagtukoy sa `code_li`. Kapag may napili, tatawagin muna ng component ang `setLang(code)`, saka isasagawa ang opsyonal na `onPick(code)` — angkop dito para i-update ang address.

## Halimbawa ng paggamit

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Paglalarawan ng interface

- Ang default export na `I18n(dom, code_li, pop_dom, onPick)`：nag-mo-mount ng button ng icon ng wika at nagbabalik ng `unmount()`
- Ang named export na `i18nOpen(pop_dom, code_li, onPick, onClose)` ay direktang magpapakita ng language selection window at magbabalik ng close function. Halimbawa: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
