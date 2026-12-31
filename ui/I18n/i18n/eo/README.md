# Butono por ŝanĝi lingvon kaj pop-up fenestro por elekto per virtuala rulado

Integru la lingvan liston de `@i18n.site/lang` kaj, kombinte `Box` kun `Scroll`, provizu senrefreŝigan sperton por ŝanĝi lingvon.

Post kiam oni alklakas la butonon, unue aperas `Load`, poste oni ŝargas la lingvan liston kaj la rulumkomponenton. Dum la atendado oni povas ĝin fermi; se la ŝargo malsukcesas, oni povas provi denove en la ŝprucfenestro.

## Ĉefaj punktoj de la integriĝo

La eniro de la personigita aplikaĵo unue importas el `ui/$i18n/_.js` kaj alvokas `init(lang_li, from_lang, initial)`. `I18n(dom)` defaŭlte uzas la lingvan liston de la funkciiga medio; per `code_li` oni povas limigi la gamon. Kiam elemento estas elektita, la komponento unue alvokas `setLang(code)` kaj poste plenumas la opcion `onPick(code)`; tie taŭgas ĝisdatigi la adreson.

## Ekzemplo de uzado

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Priskribo de la interfaĉo

- Defaŭlte eksportas `I18n(dom, code_li, pop_dom, onPick)`: montas la lingvan ikonbutonon kaj redonas `unmount()`
- La nomata eksporto `i18nOpen(pop_dom, code_li, onPick, onClose)` rekte montras la fenestron por elekti lingvon kaj redonas la fermofunkcion. Ekzemple: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
