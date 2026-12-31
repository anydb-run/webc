# Component d'intercanvi de pestanyes (admet cantonades còncaves sense juntes i persistència)

Componente de barra de pestanyes multiplataforma, amb suport per a canvis de navegació purs, renderització personalitzada de pestanyes i una vista de pestanyes amb cantonades còncaves i panells de contingut, amb transicions sense interrupcions.

Quan només calgui una barra de pestanyes amb un guionet baix, utilitzeu [TabLine](https://webc.site/zh/ui/TabLine). Totes dues comparteixen l'estat de selecció i les operacions de teclat. Les fletxes esquerra i dreta permeten alternar en bucle, i `Home` i `End` us porten al primer i l'últim, respectivament.

## Punts clau d'integració

Cada element ha de proporcionar almenys un valor i una etiqueta. Si cal personalitzar el contingut, passeu `renderPanel(panel)` i `labelRender(button)`. Quan el valor canvia, `setVal(value)` activa per defecte `onChange(value)`; si només voleu sincronitzar la interfície, feu servir `setVal(value, false)`. En desmuntar, criqueu `unmount()`.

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
- El sisè paràmetre `lazy` és `false` per defecte. Si el configureu com a `true`, `renderPanel` només s'executa la primera vegada que es selecciona cada panell; en canviar-lo i tornar-hi, es manté el contingut introduït. Si cal una càrrega asíncrona, el callback del panell pot retornar directament la funció de neteja de [lazyMount](../lazyMount/).
- Retorna `[setVal, setLabels, unmount]`: funció de canvi actiu, funció per actualitzar el text de la pestanya segons la seva posició `setLabels([label, ...])` i funció de neteja.
