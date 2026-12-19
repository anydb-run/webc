# Menú desplegable de selección única con frecha

Executa `webc add DropChoice`. É axeitado para alternar entre modos xunto a un título fixo. O elemento actual móstrase con texto azul e unha frecha SVG á esquerda; ao volver abrir o menú, o foco sitúase no elemento actual.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Acceso con móbil', ['Acceso con contrasinal', 'Acceso con SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` recibe por orde as funcións de retorno das opcións; o estilo predeterminado do botón activado é `BtnIco`.
- `init(title, label_li, index?)` establece o nome para lectores de pantalla, o texto das opcións e o índice de selección, que comeza en cero. Na primeira execución, selecciona por defecto a primeira opción. Ao cambiar de idioma, omitir o índice permite conservar a selección.
- Tras seleccionar unha opción, o menú péchase e chámase á función de retorno correspondente. As frechas arriba e abaixo moven o foco, e Esc cancela a selección. `unmount()` elimina o botón, o panel e os escoitadores.
- Para operacións dunha soa vez, usa [DropMenu](https://webc.site/zh/ui/DropMenu); para cuadrículas de iconas, usa [DropGrid](https://webc.site/zh/ui/DropGrid).
