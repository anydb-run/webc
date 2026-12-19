# Menú desplegable d'elecció única amb fletxa

Executa `webc add DropChoice`. És adequat per canviar entre modes al costat d'un títol fix. L'element seleccionat es mostra amb text blau i una fletxa SVG a l'esquerra; en reobrir el menú, el focus es coloca a l'element actual.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Inici de sessió amb mòbil', ['Inici de sessió amb contrasenya', 'Inici de sessió amb SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` rep en ordre les funcions de retorn de les opcions; l'estil predeterminat del botó activador és `BtnIco`.
- `init(title, label_li, index?)` estableix el nom per a lectors de pantalla, el text de les opcions i l'índex de selecció, començant des de zero. La primera vegada, selecciona automàticament la primera opció. En canviar d'idioma, ometre l'índex permet conservar la selecció.
- Un cop seleccionada una opció, el menú es tanca i es crida la funció de retorn corresponent. Les tecles de fletxa amunt i avall mouen el focus, i Esc cancel·la. `unmount()` elimina el botó, el panell i els escoltadors.
- Per a operacions puntuals, utilitza [DropMenu](https://webc.site/zh/ui/DropMenu); per a una graella d'icones, utilitza [DropGrid](https://webc.site/zh/ui/DropGrid).
