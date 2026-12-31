# Targetes i llistes de vidre esmerilat sense costures

Targetes de vincles/operacions amb aspecte de vidre semitransparent i llistes de graella adaptatives; en passar-hi el cursor, apareix una fletxa fina a la dreta i admeten un estat actiu ressaltat.

## Punts claus d'integració

Munta el component cridant `Card(dom)` i mostra enllaços normals amb `init(item_li, index?)`; en aquest cas, el navegador gestiona la navegació. Si passes `onPick(item, index)`, en fer clic es canvia primer l'element seleccionat i després es lliuren l'element original i l'índex a la callback perquè l'aplicació gestionin la navegació. Utilitza `setActive(-1)` per eliminar el ressaltat i crida `unmount()` en sortir de la pàgina.

## Exemples d'ús

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Copiar el component amb un clic', '/Copy']], 0)
```

## Paràmetres i exportacions

- `Card(dom, onPick?)` retorna `[init, setActive, unmount]`. Cada entrada té el format `[name, brief, href?]`. Si `init` omet l'índex, es manté la posició seleccionada sempre que continuï sent vàlida.
- Exportació anomenada `cardOne(dom, name, brief, href, onTap)`：munta una única targeta i retorna `unmount()`
- `.Card > .Name` aplica una disposició elàstica horitzontal i permet el canvi de línia, per mostrar les etiquetes d'estat en paral·lel al costat del títol
- `.Card.Draft`: variació d'estat d'esborrany, utilitza un marc fin i discontinu en color ambre i un fons de vidre clar i càlid, per distingir les entrades no publicades en mode de desenvolupament
