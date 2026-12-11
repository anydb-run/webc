# Component d'intercanvi de pestanyes (admet cantonades còncaves sense juntes i persistència)

Component de barra de pestanyes multiplataforma que admet el commutament de navegació pur, les pestanyes dinàmiques basades en funcions i la vista de pestanyes amb cantonades còncaves sense juntes i panells de contingut.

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
- `item_li`: matriu de configuració de les pestanyes `[[val, label, renderPanel?], ...]`, on `label` admet una cadena de text o una funció
- `active_val`: valor de l'element seleccionat per defecte
- `onChange(val)`: callback de canvi de l'element seleccionat
- `store_key`: clau opcional de persistència a `localStorage`
- Retorna `[setVal, setLabels, unmount]`: la funció per canviar activament, la funció per actualitzar el text de les etiquetes in situ i la funció de neteja
