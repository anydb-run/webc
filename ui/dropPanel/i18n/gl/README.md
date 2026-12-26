# Amosar unha capa flotante preto do botón de activación e xestionar o momento de pechala

Reutilizable por Select, SelectSearch, DropMenu e InputDate. Combínase co estilo LgPanel de Lg para unificar bordes, cantos arredondados, fondo e sombras. A capa flotante utilízase no nivel superior do navegador para evitar que a recorte un contedor con desprazamento. O chamador é responsable do contido, o rol, o evento de activación e o foco despois da apertura.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` inclúe o botón de activación `trigger` e a capa flotante `menu`. O cuarto parámetro permite especificar o elemento de posicionamento; por defecto, utilízase o botón.
- O quinto parámetro `fit(menu, width, height)` pode axustar o tamaño da grella segundo a anchura da fila exterior e a altura dispoñible, priorizando a visualización na parte superior.
- `isOpen()` consulta o estado. O atributo `aria-expanded` do elemento activador indica o estado de expansión, e o estilo da capa flotante pode seleccionarse con `:popover-open`. `position()` reposiciona a capa despois de que cambie o contido.
- `close()` pecha a capa; `dismiss()` tamén lle restitúe o foco ao botón. Premer Esc equivale a `dismiss()`. A capa pecha ao facer clic fóra, cando o foco sae dela, ao desprazar o contedor exterior ou ao cambiar o tamaño da xanela.
- `unmount()` pecha a capa e elimina os escoitadores; o chamador debe eliminar o nodo.
