# Desplega una capa flotant prop del botó d'activació i gestiona el moment de tancament

Reutilitzable per a Select, SelectSearch, DropMenu i InputDate. Combinat amb l'estil LgPanel de Lg, uniformitza el marc, les vores arrodonides, el fons i les ombres. La capa flotant utilitza el nivell superior del navegador per evitar que el contenidor de desplaçament la retalli. El cridador és responsable del contingut, el rol, l'esdeveniment d'activació i el focus després d'obrir-la.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` conté el botó d'activació `trigger` i la capa flotant `menu`. El quart paràmetre permet especificar l'element de referència per al posicionament; per defecte, s'utilitza el botó.
- El cinquè paràmetre `fit(menu, width, height)` pot ajustar la mida de la graella segons l'amplada de la fila exterior i l'alçada disponible, prioritzant la visualització a la part superior.
- `isOpen()` consulta l'estat. L'atribut `aria-expanded` de l'element activador indica si està expandit, i l'estil de la capa flotant es pot seleccionar amb `:popover-open`. `position()` reposiciona la capa després que canviï el contingut.
- `close()` amaga la capa; `dismiss()` també retorna el focus al botó. Premre Esc equival a `dismiss()`. La capa s'amaga en fer clic fora, quan el focus en surt, en desplaçar el contenidor exterior o en canviar la mida de la finestra.
- `unmount()` amaga la capa i neteja els escoltadors; el cridador n'ha d'eliminar el node.
