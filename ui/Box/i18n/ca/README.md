# Modal (admet caput, botó de tancament i tancament amb Esc)

Capa modal de vidre esmerilat centrada, amb suport per a contingut de targeta personalitzat, clic a la superposició i tancament amb la drecera de teclat `Esc`.

## Exemple d'ús

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contingut de l'avís')
  $add(card, title)
  return () => {}
})
```

## Descripció dels paràmetres

- render(card, boxClose)：munta el contingut del modal i pot retornar una clausura de neteja
- dom：contenedor de muntatge; per defecte, utilitza `$root()`
- cls：classes addicionals que s’afegeixen al node arrel `.Box` (per exemple, `Wide` per a un modal ample)
- onClose：callback de notificació després de tancar el modal
- `closable`: si es permet tancar mitjançant la superposició, el botó de tancament i `Esc`; per defecte `true`.
