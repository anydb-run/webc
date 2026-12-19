# Menú de iconos con disposición automática

Executa `webc add DropGrid`. O botón circular co triángulo expande o panel de iconos, axeitado para barras de ferramentas e ventás emerxentes de inicio de sesión. O panel escolle o número de filas e columnas segundo a anchura do contedor, o espazo restante na pantalla e a etiqueta máis longa; a última fila queda centrada. Se non hai altura suficiente, permite o desprazamento por roda.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Máis accións', ['Copiar', 'Compartir'])
```

- `DropGrid(dom, item_li, cls?)` dispón os iconos segundo a anchura de `dom`. `cls` é o estilo do botón de activación; por defecto é `BtnC`.
- Cada elemento ten a forma `[función de retornado, clase do icono]`, e o icono configúrase mediante `.CopyIcon > .Ico`. `init(title, label_li)` actualiza de forma sincronizada o nome para lectores de pantalla do botón e o texto das opcións; un panel xa expandido volve calcular as súas dimensións.
- As teclas de dirección permiten moverse entre filas ou cara á esquerda e á dereita; Enter executa a acción, e Esc pecha o panel e devolve o foco ao botón. O compoñente reutiliza a lóxica de posicionamento e peche de [DropMenu](https://webc.site/zh/ui/DropMenu). Antes de eliminalo, chama a `unmount()`.
- Se precisas mostrar directamente algúns botóns fóra do panel, usa [DropBar](https://webc.site/zh/ui/DropBar).
