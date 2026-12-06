# Component de cerca de la paleta de comandes global

Botó de cerca circular amb efecte de vidre esmerilat combinat amb un tauler de filtres emergent; admet les dreceres `/` i `Cmd+K`, la selecció amb les fletxes amunt i avall del teclat i un disseny adaptatiu al teclat virtual en dispositius mòbils.

## Exemple d'ús

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Component de còpia amb un sol clic', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Paràmetres i exportació

- Exportació per defecte `Search(dom, listGet, pop_dom, onPick)`: munta el botó de cerca i les dreceres globals, i retorna `unmount()`
- Exportació amb nom `searchOpen(pop_dom, listGet, onPick, onClose)`: obre directament el tauler de cerca i retorna la funció de tancament
- `listGet`: admet una matriu o una funció síncrona/asíncrona que retorna una llista `[name, brief, href?]`
