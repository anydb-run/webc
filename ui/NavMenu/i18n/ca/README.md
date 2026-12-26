# NavMenu Menú de navegació superior responsiu

En escriptori, es mostren horitzontalment enllaços de navegació en forma de càpsules de vidre independents entre si (reutilitzant `.BtnP` de `Btn`, amb la mateixa alçada i aparença que `.BtnC` a la dreta; l'element actiu `.A` s'identifica amb una ombra còncava). Quan l'amplada de la finestra és `<= 700px`, es plega automàticament en un botó d'hamburguesa rodó. Al primer clic, es carrega sota demanda el menú lateral `ui/Side`, i també s'admet una llista d'enllaços HTML `<a>` amb renderització estàtica i hidratació progressiva.

## Punts clau d'integració

Invoca `NavMenu(dom, pop_dom?, onPick?)` per muntar el component; retorna `[init, setActive, unmount]`. Fes servir `init(items, active?)` per establir simultàniament els enllaços i la pàgina activa; cada element només requereix `[label, href]`. Per a la pàgina activa pots passar l'adreça d'un enllaç o un índex a partir de 0; si s'omet, es manté la selecció anterior. Per canviar només la pàgina activa, fes servir `setActive(key)`.

La navegació d'escriptori i el menú lateral mòbil comparteixen l'opcional `onPick(href, index, label)`, que no ha de retornar cap valor. Si es proporciona un callback, l'aplicació es fa càrrec de la redirecció. Per a la navegació estàtica, invoca `navMenuHydrate` per vincular els enllaços existents; en desmuntar, executa la funció de neteja retornada.

## Ús

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderització al client
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Inici', '/zh/'],
  ['Documentació', '/zh/doc/dev'],
  ['Components', '/zh/ui/']
], '/zh/')

// Hidratació progressiva de l'HTML estàtic amb SSG (conserva les etiquetes <a> per a SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Característiques

- Les classes `.NavList > .NavLink.BtnP` d'escriptori i `.NavDrawer > .NavLink` del calaix mòbil comparteixen el mateix estat.
- L'estil dels enllaços d'escriptori depèn íntegrament de `.BtnP`, sense marcs addicionals; el marge esquerre queda alineat amb el contingut de la pàgina `.PageW`, de manera que no cal cap compensació mitjançant margines negatius.
- Admet la sortida directa de previsualització amb SSG i la renderització al client web

## Paràmetres i exportacions

- L'exportació per defecte és `NavMenu(dom, pop_dom = null, onPick = null)`, que retorna `[init, setActive, unmount]`. `pop_dom` és el contenidor on es munta el menú lateral mòbil; si s'omet, s'utilitza el node arrel del menú.
- `init(items, active = última selecció)` estableix la llista d'enllaços i l'element actiu. Cada element és `[label, href]`, i `active` pot ser l'adreça d'un enllaç o un índex a partir de zero.
- `setActive(indexOrHref)` actualitza l'element actiu i tanca el menú lateral mòbil. `onPick(href, index, label)` es dispara en fer clic a l'escriptori o al menú lateral; abans de disparar-se, ja s'ha actualitzat l'element actiu i s'ha impedit la redirecció nativa.
- Exportació anomenada `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: pren el control d'un `.NavMenu` prerenderitzat; `pop_dom` és, per defecte, el node arrel de la pàgina, i retorna una funció de desmuntatge. Si falten els botons o la llista, retorna una funció d'operació buida.
