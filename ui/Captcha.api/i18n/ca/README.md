---
publish: false
---

# Interfície binària del codi de verificació de vol

Executeu `bun run captcha` al directori arrel de WebC per iniciar el servei local de Bun. La demostració comparteix un mateix fitxer Wasm amb el servidor.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Per obtenir una pregunta, envieu una sol·licitud POST a `/captcha`. La resposta conté, per ordre, un identificador de pregunta de 16 bytes, la longitud de l'SVG en 2 bytes, l'SVG i 5761 bytes de dades del joc.
- Per verificar, envieu a `/captcha/verify` l'identificador de la pregunta, un operand de 2 bytes, un descriptor de trajectòria de 4 bytes, les operacions per fotograma i la trajectòria. El paquet complet no pot superar els 837 bytes. El bit més significatiu de cada operació indica el foc i els 7 bits restants indiquen la posició del control lliscant.
- Els enteros de múltiples bytes utilitzen l'ordre little-endian i el tipus de missatge és `application/octet-stream`. Si la verificació s'aprova, es retorna 204; si no, es retorna 422. Cada tiquet només es pot verificar una vegada.
- El servidor pot llegir `{ id, commands, trace, passed }` mitjançant el callback opcional `onTrace`. La demostració guarda els tiquets dins del procés i no els connecta a cap sessió de negoci.
