# Menú de navegació lateral amb vidre esmerilat fixat a la part superior

Panell de navegació superior i lateral de vidre líquid sense costures (sense ombres externes), que es retrau i es mostra de manera fluida juntament amb la barra de navegació superior mitjançant `var(--nav-top, 68px)`, ajustant-ne la posició i limitant l’altura de la zona visible; incorpora una línia divisòria per als títols, sangries multinivell (`.L3`) i una barra indicadora blava a l’esquerra per a l’estat actiu; admet la renderització dinàmica CSR i l’hidratació progressiva SSG.

## Punts clau d'integració

Només cal passar una llista `[label, href, active, level]` per conservar el comportament natiu dels enllaços. Si cal fer navegació interna, passeu `onPick(href, index, label)`; l'element seleccionat s'actualitzarà primer. Els menús estàtics existents es poden vincular directament amb `menuHydrate`. En desmuntar, crideu la funció de neteja corresponent.

## Exemple d'ús

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Documentació', [
  ['Primeres passes', '#start', true],
  ['Estructura del catàleg', '#tree', false, 3]
])

// Renderització estàtica amb idratació progressiva del DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paràmetres i exportacions

- `Menu(dom, onPick = null, cls = '')` munta la barra lateral i retorna `{ root, init, setActive, unmount }`. `cls` s'afegeix a la llista de classes del node arrel.
- `init(title, item_li)` actualitza de manera síncrona el títol i la llista d'enllaços. Cada element és `[label, href, active?, level?]`; si `level` és superior a 2, s'utilitzen classes de sagnat com `.L3`; si s'omet, es tracta com a element de primer nivell. Si el títol és una cadena buida, s'amaga la barra de títol.
- `setActive(indexOrHref)` actualitza l'element actiu segons un índex (que comença per zero) o l'adreça de l'enllaç, i desplaça la vista fins a la posició visible.
- Després de passar `onPick(href, index, label)`, abans del clic a un enllaç s'actualitza l'element actiu, es bloqueja la navegació nativa i es crida la funció de retrocrida; un cop retorna, l'aplicació decideix la navegació.
- Exportació anomenada `menuHydrate(root, onPick = null)`: pren el control del node `.Menu` pre-renderitzat i retorna `[setActive, unmount]`. Si el node no conté `.MenuList`, retorna funcions de cap operació.
