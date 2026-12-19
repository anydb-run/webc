# Buton i ndërrimit shumëgjuhës dhe dritare zgjedhjeje me rrëshqitje virtuale

Integron listën e gjuhëve `@i18n.site/lang`, duke bashkëlidhur `Box` dhe `Scroll` për një përvojë ndërrimi gjuhe pa rifreskim.

Pas klikimit të butonit, fillimisht shfaqet `Load`, pastaj ngarkohen lista e gjuhëve dhe komponenti i rrëshqitjes. Gjatë pritjes mund ta mbyllni; në rast dështimi të ngarkimit, mund të provoni sërish brenda dritares pop-up.

## Pika kryesore të integrimitt

Për hyrjen e aplikacionit të personalizuar, importoni dhe thirrni fillimisht `init(lang_li, from_lang, initial)` nga `ui/$i18n/_.js`. `I18n(dom)` përdor në mënyrë të parazgjedhur listën e gjuhëve gjatë ekzekutimit. Duke caktuar `code_li`, mund ta kufizoni diapazonin. Kur zgjidhet, komponenti thërret fillimisht `setLang(code)` dhe më pas ekzekuton opsionin `onPick(code)`, e përshtatshme për të përditësuar adresën këtu.

## Shembull përdorimi

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Përshkrimi i ndërfaqes

- Eksporti i parazgjedhur `I18n(dom, code_li, pop_dom, onPick)`: monton butonin e ikonës së gjuhës dhe kthen `unmount()`
- Eksportimi me emërtim `i18nOpen(pop_dom, code_li, onPick, onClose)` shfaq drejtpërdrejt dritaren e zgjedhjes së gjuhës dhe kthen funksionin e mbylljes. Për shembull: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
