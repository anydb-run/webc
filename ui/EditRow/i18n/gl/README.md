# Editar e gardar na liña orixinal

Á esquerda móstranse o nome do campo e o valor actual; se o valor está baleiro, só se mostra o nome do campo. Prema no lapis para expandir o formulario, prema Intro para gardar ou Esc para cancelar. A validación dos campos é xestionada por [Input](https://webc.site/zh/ui/Input). Se o envío se rexeita ou se produce unha excepción na solicitude, amósase unha mensaxe por riba do botón de acción e consérvase o borrador para poder reintentar.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Cidade')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Cidade na que se atopa', 'Introduza o nome da cidade')
```

- `EditRow(dom, value, editor, onSaved?, render?)` recibe a cadea actual e o editor. De maneira predeterminada, amósase como texto; tamén se poden amosar avatares e outros contidos mediante `render(dom, value)`, que devolve unha función de limpeza opcional.
- `editor(form, value)` devolve `[primeiro campo de entrada, submit, unmount]`. Ao enviar, chámase a `submit()`; se o envío se realiza correctamente, devólvese a nova cadea de visualización; se se rexeita, devólvese `null`; se se produce unha excepción, esta propágase directamente. Admite envíos asíncronos e conserva a entrada introducida en caso de fallo.
- `init(title, invalid?, action?)` actualiza o nome do campo, a mensaxe de rexeitamento e a indicación do icono, conservando o contido que se está a editar. Un botón externo tamén pode chamar a `start(button)` para iniciar a edición.
- Tras completarse correctamente, chámase a `onSaved(value)`. Ao chamar a `unmount()`, límpanse o formulario e o contido visualizado; con todo, as gardaxes xa enviadas continúan notificando ao chamador.

## Usar por separado a liña de visualización e o formulario

- `editLine(dom, onEdit, pos?)` devolve a liña de visualización. Chame a `init(title, value, action)` para actualizar o texto. En `leading`, á esquerda, pódese anexar un avatar, mentres que `current` mostra o valor actual. O lapis utiliza [Pop](https://webc.site/zh/ui/Pop) para amosar indicacións de acción, situadas por defecto á esquerda. Ao premer no lapis, chámase a `onEdit`; ao abandonar a páxina, chámase a `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` monta o formulario no contedor especificado e devolve `[init, unmount]`. Chame a `init(invalid)` para establecer a mensaxe de rexeitamento. O editor pode recibir un terceiro parámetro correspondente ao botón de gardar, ao que se lle pode establecer `disabled` antes de que o contido estea listo.
- Cando só se deba modificar unha liña curta de texto, pódese usar directamente [InlineEdit](https://webc.site/zh/ui/InlineEdit).
