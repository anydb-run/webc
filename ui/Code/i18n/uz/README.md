# Och rangli kod namoyish konteyneri va bir bosishda nusxalash

Och rangli mayda gradial shisha teksturali kod bloklari va bir qatorli buyruq doʻzalari, ichida `Copy` ikonkasi bilan nusxalash tugmasi mavjud.

## Ishlatish misoli

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`: montaj uchun mezon tugun
- `text`：Dastlabki kod satiri, keyinchalik `setText(text)` orqali joyida yangilanadi
- `lang`: ixtiyoriy til belgisi
- `inline`: bir qatorli ixcham buyruq rejimini yoqish yoki oʻchirish, standart `false`
- Qaytariladigan qiymat `[setText, unmount]`: kontent yangilash funksiyasi va demontaj tozalash funksiyasi
