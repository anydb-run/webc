# Putan atharrachaidh iomair-earainn agus uinneag-phopaidse taghaidh le sgroladh bhochd

Cur liosta iomair-earainn `@i18n.site/lang` a-steach, ann an co-bhonn ri `Box` is `Scroll`, gus eòlas atharrachaidh iomair-earainn gun ath-luchdachadh a thoirt.

An dèidh briogadh air a' phutain, nochdaidh `Load` an toiseach, an uair sin luchdaichidh e liosta nan cànanan agus am pàirt-sgrolaidh. Faodar a dhùnadh fhad 's a tha e a' feitheamh; mura rathdaich an luchdachadh, faodar feuchainn a-rithist anns an uinneag-phop-up.

## Prìomh phuingean a' cheangail

Airson prìomh phuing a ghnàthachadh, thoir a-steach bho `ui/$i18n/_.js` agus gairm `init(lang_li, from_lang, initial)` an toiseach. Cleachdaidh `I18n(dom)` liosta nan cànanan aig àm ruith mar bhun-roghainn. Faodar `code_li` a shònrachadh gus an raon a chuingealachadh. Nuair a thèid roghainn a dhèanamh, gairmidh am pàirt `setLang(code)` an toiseach, an uair sin gairmidh e `onPick(code)` ma tha e ann; tha seo freagarrach airson an seòladh a ùrachadh an seo.

## Eisimpleir chleachdaidh

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Mìneachadh eadar-aghaidh

- Foillseachadh àbhaisteach `I18n(dom, code_li, pop_dom, onPick)`: ceanglaicheas putan icon iomair-earainn is thilleas `unmount()`
- Tha an às-mhàil ainmichte `i18nOpen(pop_dom, code_li, onPick, onClose)` a' fosgladh uinneag taghaidh chànan gu dìreach agus a' tilleadh gnìomh dùnaidh. Mar eisimpleir: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
