# Capçalera amb degradat gravat i centrada

Combinació de títol gran i subtítol centrats a la part superior de la pàgina, que mitjançant `background-clip: text` i una ombra interior Crisp aconsegueix una textura de gravat nítida.

## Exemple d'ús

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Biblioteca de components multiplataforma minimalista')
```

## Paràmetres i valors retornats

- `dom`: node host on es munta
- `title`: text del títol principal
- `brief`: text del subtítol
- Retorna `[setTitle, setBrief, unmount]`: funcions per actualitzar el títol, actualitzar la descripció i netejar en desmuntar
