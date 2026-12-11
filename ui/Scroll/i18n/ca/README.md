# Contenidor lleuger de barres de desplaçament superposades virtuals

Amaga les barres de desplaçament natives i dibuixa controls lliscants flotants en els eixos horitzontal i vertical.

## Exemple d'ús

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paràmetres i valors de retorn

- `dom`: node host exterior amb alçada o amplada fixa
- `axis`: direcció de desplaçament, `'v'` (vertical) o `'h'` (horizontal)
- `cls`: classe d'estil addicional
- Retorna `[inner, sync, unmount]`: el contenidor de contingut, la funció per recalculant les dimensions i la funció de destrucció
