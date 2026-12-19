# Capçalera amb degradat gravat i centrada

Combinació de títol gran i subtítol centrats a la part superior de la pàgina, que mitjançant `background-clip: text` i una ombra interior Crisp aconsegueix una textura de gravat nítida.

## Punts clau d'integració

Després de muntar, crida `init(title, brief?)` per establir de manera síncrona el títol i el subtítol. Si s'omet el segon paràmetre, s'esborra el subtítol. En canviar d'idioma, es conserva el node original; quan es destrueix la pàgina, crida `unmount()`.

## Exemple d'ús

```js
const [init, unmount] = H1(host)
init('WebC', 'Biblioteca minimalista de components multiplataforma')
```

## Paràmetres i valors retornats

- `dom`: node host on es munta
- `title`: text del títol principal
- `brief`: text del subtítol
- Retorna `[init, unmount]`, que serveix per actualitzar el contingut i desmuntar el component
