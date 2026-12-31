# Menú desplegable d'operacions

Desplega les operacions amb el botó triangular. El menú apareix a la part superior del navegador i es pot col·locar dins d'una finestra emergent o d'una llista desplaçable. Es tanca automàticament en fer clic fora del menú o en desplaçar la llista.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Més operacions', ['Canvia el nom', 'Crea una còpia'])
```

- `DropMenu` és adequat per a operacions amb text. En una sola opció, la icona i el text queden centrats. En un menú amb diverses opcions, l'amplada es determina segons la fila més llarga i el text queda alineat a l'esquerra.
- Cada opció del menú és `[callback, nom de classe d'estil de la icona?]`. Si s'hi passa un nom de classe, es pot definir la icona amb `.nomDeClasse > .Ico`.
- El tercer paràmetre és el nom de classe d'estil del botó activador. Per defecte, `DropMenu` utilitza `BtnIco`.
- Per canviar d'idioma, crida `init(nomDelMenú, llistaDeTextsDeLesOpcions)` dins del callback `$i18n`. El botó i el menú comparteixen el mateix nom d'accessibilitat i no es mostra cap bombolla en passar-hi el cursor.
- Fes servir les tecles amunt i avall per obrir el menú o moure el focus; prem Retorn per executar l'acció i Esc per tancar-lo i tornar al botó activador.
- Crida `unmount()` per eliminar el component i els escoltadors.

## Punts clau d'integració

Primer proporciona el callback de clic de cada opció i, tot seguit, utilitza `init(trigger, label_li)` per establir els noms del botó i de les opcions del menú en el mateix ordre. Si només canvies l'idioma, només cal tornar a definir les etiquetes. En desinstal·lar-lo, crida `unmount()`.

## Paràmetres i exportacions

- Per defecte s'exporta `DropMenu(dom, item_li, cls = 'BtnIco')`, que retorna `[init, unmount]`. Cada opció és `[pick, iconClass?]`, i `cls` és el nom de classe d'estil del botó activador.
- Mitjançant exportació anomenada, s'ofereix `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, que retorna `[init, buttons, unmount]`. `panel_cls` afegeix una classe al panell, `fit(menu, width, height)` ajusta el disseny de la capa flotant i `nextRow(buttons, index, delta)` gestiona el desplaçament amb les tecles de direcció en una graella de diverses files.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` repren el node d’un element de menú ja creat i retorna `[init, unmount]`. Després de seleccionar-lo, primer es tanca el menú i després es crida `onPick(index)`, conservant el redirigiment natiu de l’enllaç. Per als menús d’enllaços externs, es pot utilitzar directament [LinkMenu](https://webc.site/zh/ui/LinkMenu).

El panell d'icones utilitza [DropGrid](https://webc.site/zh/ui/DropGrid); per recollir automàticament els botons, utilitza [DropBar](https://webc.site/zh/ui/DropBar); si cal indicar l'opció seleccionada, utilitza [DropChoice](https://webc.site/zh/ui/DropChoice).
