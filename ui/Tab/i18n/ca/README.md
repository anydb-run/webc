# Component d'intercanvi de pestanyes (admet cantonades còncaves sense juntes i persistència)

Componente de barra de pestanyes multiplataforma, amb suport per a canvis de navegació purs, renderització personalitzada de pestanyes i una vista de pestanyes amb cantonades còncaves i panells de contingut, amb transicions sense interrupcions.

## Exemple d'ús

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Paràmetres i valors de retorn

- `dom`: node amfitrió de muntatge
- `item_li`: array de configuració de pestanyes `[[val, label, renderPanel?, labelRender?], ...]`, on `label` és sempre una cadena, i `labelRender(btn)` s'utilitza per muntar contingut personalitzat dins del botó.
- `active_val`: valor de l'element seleccionat per defecte
- `onChange(val)`: callback de canvi de l'element seleccionat
- `store_key`: clau opcional de persistència a `localStorage`
- Retorna `[setVal, setLabels, unmount]`: funció de canvi actiu, funció per actualitzar el text de la pestanya segons la seva posició `setLabels([label, ...])` i funció de neteja.
