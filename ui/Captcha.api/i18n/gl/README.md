---
publish: false
---

# Interfaz binaria do captcha de voo

No directorio raíz de WebC, executa `bun run captcha` para iniciar o servizo local de Bun. A demostración comparte co servidor o mesmo ficheiro Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Para obter a pregunta, fai un POST a `/captcha`. A resposta contén, por orde, 16 bytes de número de pregunta, 2 bytes de lonxitude SVG, o SVG e 4333 bytes de datos do xogo. Os datos do xogo compóñense de 8 bytes de semilla de movemento, 5 bytes de orientación inicial e 4320 bytes de datos de partículas entrelazados. Cada disco voador ten 288 partículas, e cada partícula represéntase con tres bytes para a posición tridimensional e o brillo. O servidor, segundo a semilla gardada no billete, reproduce o cruceiro, os impactos continuos e o transporte; o cliente non precisa enviar posicións nin eventos de transporte.
- Para a verificación, envía a `/captcha/verify` o número de pregunta, 2 bytes de operando, 4 bytes de descriptor de traxectoria, operacións por fotograma e traxectoria. 20 pasos por segundo fixos, un máximo de 500 pasos e 63 puntos de traxectoria. Cabeza de 22 bytes máis operacións e traxectoria; o paquete completo non supera os 837 bytes. O cliente envía un corpo de petición binario sen comprimir, que debe ter `Content-Length`. O bit máis alto de cada operación indica o disparo; os 7 bits restantes indican a posición no carril.
- Os enteiros de múltiplos bytes son little-endian, e o tipo de mensaxe é `application/octet-stream`. Si se admite gzip, comprímanse as respostas. Se a verificación supera, devólvese 204; se non, 422. En ambos os casos non hai corpo de resposta. O cliente só volve a pedir a pregunta tras facer clic en reintentar. Cada billete só se verifica unha vez.
- O servizo Bun establece `maxRequestBodySize` en 837. A ruta de verificación rexeita as peticións sen lonxitude (411), as peticións demasiado longas (413) e as peticións con codificación de contido (415). Wasm comprueba os pasos, o tempo e a lonxitude total antes de reproducir.
- O servidor pode ler `{ id, commands, trace, passed }` mediante a devolución de chamada opcional `onTrace`. A demostración garda os tickets dentro do proceso e non os integra nas sesións de negocio.
