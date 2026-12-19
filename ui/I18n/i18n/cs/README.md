# Tlačítko pro přepínání jazyků a vyskakovací okno pro výběr virtuálního posuvu

Integrujte seznam jazyků `@i18n.site/lang` a pomocí komponentů `Box` a `Scroll` nabídněte přepínání jazyka bez načítání stránky.

Po kliknutí na tlačítko se nejprve zobrazí `Load` a poté se načte seznam jazyků a komponenta pro posouvání. Během čekání lze okno zavřít; při selhání načítání lze akci zopakovat přímo v okně.

## Klíčové body integrace

Pro vlastní aplikaci importujte z `ui/$i18n/_.js` a zavolejte `init(lang_li, from_lang, initial)`. `I18n(dom)` standardně používá seznam jazyků při spuštění. Určením `code_li` lze rozsah omezit. Při výběru komponenta nejprve zavolá `setLang(code)` a poté provede volitelnou funkci `onPick(code)`, což je vhodné místo pro aktualizaci adresy.

## Příklad použití

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Popis rozhraní

- Ve výchozím nastavení exportuje `I18n(dom, code_li, pop_dom, onPick)`: připojí tlačítko s jazykovou ikonou a vrátí `unmount()`
- Jmenovaný export `i18nOpen(pop_dom, code_li, onPick, onClose)` přímo zobrazí okno pro výběr jazyka a vrátí funkci pro zavření. Například `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
