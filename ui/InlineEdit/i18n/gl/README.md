# Editar liña de texto in situ

Adecuado para textos curtos como nomes de usuario ou alcumes. Ao facer clic no lapis ou dobre clic no valor actual, o cadro de entrada substitúe a liña de visualización e selecciona o texto orixinal. Intro ou un clic no visto para gardar; Esc ou un clic na cruz para cancelar. Ao perder o foco, o borrador consérvase.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Nome de usuario', 'Ese nome de usuario xa está en uso')
```

- `rename(value)` recibe o texto con espazos en branco eliminados no comezo e no final. Se o gardado ten éxito, devólvese `1`; se se rexeita, devólvese `0` e os erros de rede lánzanse directamente. Admítese o retorno asíncrono.
- Un contido baleiro non se pode enviar. Se o contido non cambia, recóllese directamente. Se o gardado falla, consérvase a entrada; pode reintentarse tras unha modificación. Só cando o cambio real se completa con éxito se chama ao opcional `onSaved(value)`.
- O último parámetro é o `autocomplete` do cadro de entrada nativo; o valor por defecto é `off`.
- `init(title, invalid?)` actualiza a etiqueta e a mensaxe de rexeitamento. Pódese volver chamar ao cambiar de idioma; a entrada actual consérvase invariable.
- Un botón externo pode chamar a `start()` para comezar a edición. Ao saír da páxina, chámase a `unmount()`.

Ao enviar varios cadrados de entrada xuntos, pódese usar `editForm` de [EditRow](https://webc.site/zh/ui/EditRow) para montar o formulario nunha páxina independente.
