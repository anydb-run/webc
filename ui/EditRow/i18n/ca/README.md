# Edita i desa en la línia original

A l'esquerra es mostren el nom del camp i el valor actual; si el valor és buit, només es mostra el nom del camp. Feu clic al llapis per desplegar el formulari, premeu Retorn per desar o Esc per cancel·lar. La validació dels camps la gestiona [Input](https://webc.site/zh/ui/Input). Si l'enviament es rebutja o es produeix una excepció en la sol·licitud, es mostra un avís damunt del botó d'acció i es conserva l'esborrany perquè es pugui tornar a provar.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Ciutat')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Ciutat actual', 'Introduïu el nom de la ciutat')
```

- `EditRow(dom, value, editor, onSaved?, render?)` rep la cadena actual i l'editor. Per defecte, es mostra com a text; també es poden mostrar avatars o altres continguts mitjançant `render(dom, value)`, que retorna opcionalment una funció de neteja.
- `editor(form, value)` retorna `[primer camp d'entrada, submit, unmount]`. En enviar-lo, es crida `submit()`; si té èxit, retorna la nova cadena de visualització; si es rebutja, retorna `null`; i en cas d'excepció, la propaga directament. Admet enviaments asíncrons i conserva les dades introduïdes quan fallen.
- `init(title, invalid?, action?)` actualitza el nom del camp, l'avís de rebuig i la icona d'ajuda, conservant el contingut que s'està editant. Un botó extern també pot cridar `start(button)` per iniciar l'edició.
- Després d'aconseguir-ho, es crida `onSaved(value)`. Cridar `unmount()` neteja el formulari i el contingut visualitzat; tot i així, les desades ja enviades continuen notificant el cridador.

## Utilitzar per separat la línia de visualització i el formulari

- `editLine(dom, onEdit, pos?)` retorna la línia de visualització. Cridar `init(title, value, action)` actualitza el text. A l'esquerra, `leading` permet enganxar un avatar, mentre que `current` mostra el valor actual. El llapis utilitza [Pop](https://webc.site/zh/ui/Pop) per mostrar consells d'acció, situats per defecte a l'esquerra. En fer clic al llapis es crida `onEdit`; en abandonar la pàgina, es crida `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` munta el formulari dins del contenidor especificat i retorna `[init, unmount]`. Cridar `init(invalid)` estableix l'avís de rebuig. L'editor pot rebre un tercer paràmetre per al botó de desat, que es pot marcar com a `disabled` abans que el contingut estigui llest.
- Quan només cal modificar una línia curta de text, es pot utilitzar directament [InlineEdit](https://webc.site/zh/ui/InlineEdit).
