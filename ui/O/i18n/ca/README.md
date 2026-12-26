# Subtítol de secció amb anell blau

Títol de secció lleuger amb un marcador d'anell buit blau `#0071e3`, compatible amb la incorporació de ranures de controls addicionals a la dreta.

## Punts clau d'integració

Només cal passar `O(dom, title)` per generar el títol de la secció. Si cal mostrar botons d'acció a la dreta, proporcioneu `rightRender(extra)`; la funció per desvincular els esdeveniments es retorna com a valor perquè el component del títol la netegi. En actualitzar el títol amb `setTitle(text)`, es manté el contingut de la dreta.

## Exemple d'ús

```js
const [setTitle, unmount] = O(section_el, 'Documentació del component')
```

## Paràmetres i valors de retorn

- `dom`: node host on es munta
- `title`: text del títol
- `rightRender(extra)`: funció opcional de renderització de la ranura dreta; pot retornar una funció de neteja
- Retorna `[setTitle, unmount]`: funció d'actualització del títol i funció de neteja per al desmuntatge
