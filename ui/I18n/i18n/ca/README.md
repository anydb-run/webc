# Botó de canvi de llengües i finestral de selecció amb desplaçament virtual

Integra la llista de llengües de `@i18n.site/lang`, combinant `Box` i `Scroll` per oferir una experiència de canvi de llengua sense recàrrega.

Després de fer clic al botó, apareix primer `Load` i, tot seguit, es carreguen la llista d'idiomes i el component de desplaçament. Es pot tancar durant l'espera i, si la càrrega falla, es pot tornar a intentar des del finestret emergent.

## Punts clau d'integració

L'entrada de l'aplicació personalitzada importa primer des de `ui/$i18n/_.js` i crida `init(lang_li, from_lang, initial)`. `I18n(dom)` utilitza per defecte la llista d'idiomes del temps d'execució. Especificant `code_li` es pot limitar l'abast. En seleccionar una opció, el component crida primer `setLang(code)` i, després, executa l'opcional `onPick(code)`; és adequat per actualitzar l'adreça en aquest punt.

## Exemple d'ús

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descripció de la interfície

- Exportació per defecte `I18n(dom, code_li, pop_dom, onPick)`: munta el botó d'icona de llengua i retorna `unmount()`
- L'exportació amb nom `i18nOpen(pop_dom, code_li, onPick, onClose)` mostra directament el finestret de selecció d'idiomes i retorna la funció de tancament. Per exemple: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
