# Botón de cambio de idioma e xanela emerxente de selección con desprazamento virtual

Integra a lista de idiomas de `@i18n.site/lang` e combina `Box` e `Scroll` para ofrecer unha experiencia de cambio de idioma sen recargar a páxina.

Despois de premer no botón, aparece primeiro `Load` e, a continuación, cárganse a lista de idiomas e o compoñente de desprazamento. Pódese pechar mentres se agarda; se a carga falla, pódese reintentar desde a xanela emerxente.

## Puntos clave de integración

Para personalizar o punto de entrada da aplicación, importe e chame primeiro a `init(lang_li, from_lang, initial)` desde `ui/$i18n/_.js`. `I18n(dom)` utiliza por defecto a lista de idiomas do tempo de execución. Ao especificar `code_li`, pódese limitar o ámbito. Cando se selecciona unha opción, o compoñente chama primeiro a `setLang(code)` e, despois, executa a función opcional `onPick(code)`, polo que é axeitado actualizar aquí o enderezo.

## Exemplo de uso

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descrición da interface

- Por defecto, exporta `I18n(dom, code_li, pop_dom, onPick)`: monta o botón coa bandeira do idioma e devolve `unmount()`
- O método exportado con nome `i18nOpen(pop_dom, code_li, onPick, onClose)` mostra directamente a xanela de selección de idiomas e devolve a función para pechala. Por exemplo, `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
