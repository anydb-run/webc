# Pulsante di cambio lingua e popup di selezione per lo scorrimento virtuale

Integra la lista di lingue di `@i18n.site/lang` e, combinando `Box` e `Scroll`, offre un'esperienza di cambio lingua senza ricaricamento.

Dopo aver cliccato il pulsante, viene prima mostrato `Load`, poi vengono caricati l'elenco delle lingue e il componente di scorrimento. È possibile chiudere durante l'attesa; in caso di errore nel caricamento si può riprovare all'interno della finestra pop-up.

## Punti chiave per l'integrazione

Per un punto di ingresso dell'applicazione personalizzato, importare prima da `ui/$i18n/_.js` e chiamare `init(lang_li, from_lang, initial)`. `I18n(dom)` utilizza di default l'elenco delle lingue in runtime. Specificando `code_li` è possibile limitarne l'ambito. Al momento della selezione, il componente chiama prima `setLang(code)`, poi esegue l'eventuale `onPick(code)`, adatto per aggiornare l'indirizzo in questo punto.

## Uso l'esempio

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descrizione dell'interfaccia

- Esportazione predefinita di `I18n(dom, code_li, pop_dom, onPick)`: monta il pulsante dell'icona della lingua e restituisce `unmount()`
- L'esportazione nominata `i18nOpen(pop_dom, code_li, onPick, onClose)` apre direttamente la finestra di selezione della lingua e restituisce la funzione di chiusura. Ad esempio `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
