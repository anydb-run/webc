# Edició in situ d'un text d'una sola línia

Adequat per a textos curts com ara noms d'usuari o malnoms. Feu clic al llapis o feu doble clic al valor actual; el camp d'edició substituirà la fila visible i seleccionarà el text original. Premeu Retorn o feu clic a la marca de verificació per desar; premeu Esc o feu clic a la creu per cancel·lar. Si es perd el focus, es conservarà l'esborrany.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('nom d'usuari', 'Aquest nom d'usuari ja està ocupat')
```

- `rename(value)` rep un text del qual s'han eliminat els espais en blanc inicials i finals. Si el desament té èxit, retorna `1`; si es rebutja, retorna `0`; en cas d'error de xarxa, llança directament una excepció. Admet retorn asíncron.
- No es pot enviar cap contingut en blanc. Si el contingut no ha canviat, es tanca directament. Si el desament falla, es conserva l'entrada; es pot tornar a intentar després de modificar-la. Només quan el canvi s'ha completat amb èxit es crida l'opcional `onSaved(value)`.
- L'últim paràmetre és l'`autocomplete` del camp d'entrada natiu; per defecte, és `off`.
- `init(title, invalid?)` actualitza l'etiqueta i el missatge de rebuig. Es pot tornar a cridar en canviar d'idioma; l'entrada actual es manté intacta.
- Un botó extern pot cridar `start()` per començar a editar. Quan se surti de la pàgina, cal cridar `unmount()`.

Quan calgui enviar diversos camps d'entrada alhora, es pot utilitzar `editForm` de [EditRow](https://webc.site/zh/ui/EditRow) per muntar el formulari en una pàgina separada.
