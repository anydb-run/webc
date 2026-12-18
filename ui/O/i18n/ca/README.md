# Subtítol de secció amb anell blau

Títol de secció lleuger amb un marcador d'anell buit blau `#0071e3`, compatible amb la incorporació de ranures de controls addicionals a la dreta.

## Exemple d'ús

```js
const [setTitle, unmount] = O(section_el, 'Documentació del component')
```

## Paràmetres i valors de retorn

- `dom`: node host on es munta
- `title`: text del títol
- `rightRender(extra)`: funció opcional de renderització de la ranura dreta; pot retornar una funció de neteja
- Retorna `[setTitle, unmount]`: funció d'actualització del títol i funció de neteja per al desmuntatge
