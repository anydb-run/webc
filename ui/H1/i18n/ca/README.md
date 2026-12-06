# Capçalera centralitzada amb degradat metàl·lic

Combinació de títol principal i subtítol centralitzats a la part superior de la pàgina, amb un delicat degradat de textura metàl·lica i una tipografia lleugera per a la descripció.

## Exemple d'ús

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Biblioteca de components multiplataforma minimalista')
```

## Paràmetres i valors retornats

- `dom`: node host on es munta
- `title`: text del títol principal
- `brief`: text del subtítol
- Retorna `[setTitle, setBrief, unmount]`: funcions per actualitzar el títol, actualitzar la descripció i netejar en desmuntar
