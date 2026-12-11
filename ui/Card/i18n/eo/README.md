# Senŝvitaj nebrilvitraj kartoj kaj listoj

Duontravideblaj vitro-aspektaj ligilo-/agaj kartoj kaj adaptiĝa retrala listo; dum supermeto maldika sago aperas dekstre, kaj aktiva elstara stato estas subtenata.

## Ekzemplo de uzo

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Kopii', 'Unuklaka kopio de la komponanto', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametroj kaj eksportoj

- Defaŭta eksporto `Card(dom, item_li, onPick)`: montras karanreton, kie ĉiu elemento estas `[name, brief, href?]`, kaj redonas `[setList, setActive, unmount]`
- Nomita eksporto `cardOne(dom, name, brief, href, onTap)`：montras unu karton kaj redonas `unmount()`
