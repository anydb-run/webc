# Newid gosodiad

Gallwch newid drwy glicio ar y testun, clicio ar y switsj neu ganolbwyntio arno a gwasgu'r belen fardd. Defnyddir blwch marcio gwreiddiol ar gyfer y switsj, ac mae'n cefnogi cyflwyno ffurflenni, ailosod a gweithrediadau bysellfwrdd.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Argraffiad presennol')
```

- Mae `Switch(dom, checked, onChange)` wedi'i ddiffodd yn ddiofyn. Pan fydd y defnyddiwr yn ei newid, gelwir y `onChange(checked)` opsiynol, gan anfon gwerth manwlon.
- Mae `init(text)` yn gosod y label a ddangosir a'r enw a ddefnyddir gan ddarllenwyr sgrin. Gallwch ei alw eto wrth newid iaith, a bydd cyflwr y switsj yn aros yr un fath.
- Defnyddiwch `input.checked` i ddarllen neu osod y cyflwr. Ni fydd gwerthoedd a neilltuir gan y cod yn sbarduno'r galwad ôl. Osodwch `input.disabled = true` i analluogi'r switsj dros dro.
- Alwch `unmount()` i dynnu'r nod a'r gwrandewyr digwyddiadau.
