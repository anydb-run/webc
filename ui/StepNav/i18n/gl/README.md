# Avanzar e volver dentro do mesmo contedor

Cada vez que se abre a páxina seguinte, limítanse primeiro os nós e os escoitadores da páxina anterior. Ao volver, chámase á función especificada para reconstruír a páxina, sen gardar en caché contidos de formularios como contrasinais nin códigos de verificación.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detalles' : 'Lista', 'Volver á lista')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Ver detalles')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` monta unha nova páxina e devolve `[header, un_li]`. Engádese a función de limpeza desta páxina en `un_li`.
- Cando se precise un título, chámase unha vez a `header()`. Actualízase o texto con `init(title, backLabel)` ou insírese a barra de pestañas en `head`. Chámase a `setBack(fn)` para cambiar a acción de volver; pásase `undefined` para ocultar o botón de volver.
- `nav.back()` ten o mesmo efecto que premer no botón de volver. Ao saír do contedor, chámase a `nav.unmount()`.
