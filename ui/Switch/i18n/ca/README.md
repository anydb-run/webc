# Canvia una configuració

Fes clic al text, a l'interruptor o, després de seleccionar-lo, prem Espai per canviar-lo. L'interruptor utilitza una casella de verificació nativa i admet l'enviament del formulari, la reinitialització i l'operació amb el teclat.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Avatar existent')
```

- `Switch(dom, checked, onChange)` està desactivat per defecte. Quan l'usuari el canvia, es crida la funció opcional `onChange(checked)`, que rep un valor boolean.
- `init(text)` estableix l'etiqueta visible i el nom per al lector de pantalla. Es pot tornar a cridar quan es canvia l'idioma, i l'estat de l'interruptor es manté.
- Llegeix o estableix l'estat mitjançant `input.checked`. Les assignacions de codi no desencadenen el callback. Estableix `input.disabled = true` per desactivar temporalment l'interruptor.
- Crida `unmount()` per eliminar el node i els escoltadors d'esdeveniments.
