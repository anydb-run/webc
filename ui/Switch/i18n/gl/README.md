# Alternar unha configuración

Podes alternar facendo clic no texto, no interruptor ou, tras poñer o foco, premendo a barra espaciadora. O interruptor emprega unha caixa de verificación nativa e permite enviar formularios, restablecer valores e operar mediante o teclado.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Avatar existente')
```

- `Switch(dom, checked, onChange)` está desactivado por defecto. Cando o usuario o alterna, chámase á función opcional `onChange(checked)`, á que se lle pasa un valor booleano.
- `init(text)` establece a etiqueta visible e o nome para lectores de pantalla. Podes chamala de novo ao cambiar o idioma; o estado do interruptor mantense.
- Ler ou establecer o estado mediante `input.checked`. As asignacións realizadas no código non activan a función de retorno. Establecer `input.disabled = true` permite desactivar temporalmente o interruptor.
- Chama a `unmount()` para eliminar o nodo e os escoitadores de eventos.
