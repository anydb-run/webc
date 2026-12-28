# Tölkuvalshnappur og sprettigluggi fyrir val í sýndarleysingu

Samþætta tungumálayfirferðina úr `@i18n.site/lang` og nota `Box` ásamt `Scroll` til að bjóða upp á tungumálabreytingu án endurhlaðningar.

Eftir að smellt er á hnappinn birtist fyrst `Load`, en síðan eru tungumáalisti og rúllutæki hlaðin. Á biðartíma er hægt að loka glugganum, og ef hleðslan mistekst er hægt að reyna aftur í sprettiglugganum.

## Lykilatriði

Í sérsniðnum forritamegin er fyrst innflutt úr `ui/$i18n/_.js` og kallað á `init(lang_li, from_lang, initial)`. `I18n(dom)` notar sjálfgefið tungumáalistann í keyrslutíma. Með því að tilgreina `code_li` er hægt að takmarka umfangið. Þegar valið er kallar tækið fyrst `setLang(code)` og síðan valfrjálsa `onPick(code)`, sem er hentugt til að uppfæra heimilisfangið hér.

## Notkunardæmi

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Lýsing á viðmóti

- Sjálfgefin útflutningur `I18n(dom, code_li, pop_dom, onPick)`: festir tungumálstáknahnappinn og skilar `unmount()`
- Nafngreint útflutningur `i18nOpen(pop_dom, code_li, onPick, onClose)` birtir beint tungumálavalsglugga og skilar lokunarfalli. Til dæmis: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
