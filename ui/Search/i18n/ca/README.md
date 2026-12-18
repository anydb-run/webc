# Component de cerca de la paleta de comandes global

Botó de cerca circular de vidre esmerilat amb panell de filtratge emergent, amb suport per als drecers `/` i `Cmd+K`, actualització automàtica de la font de dades de cerca en canviar d'idioma sense refrescar, selecció amb les fletxes amunt i avall del teclat i disseny adaptatiu al teclat virtual en dispositius mòbils.

## Exemple d'ús

```js
// Mètode 1: passar un carregador de llista (lang) =>, que actualitza les dades automàticament sense refrescar en canviar d'idioma
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Mètode 2: amb $i18n, enviar activament la funció de càrrega més recent (entra en vigor immediatament mentre el tauler estigui obert)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Paràmetres i exportació

- S'exporta per defecte `Search(dom, source, pop_dom, onPick)`: munta el botó de cerca i les dreceres de teclat globals, retorna `[setList, unmount]` i `setList(nextSource)` també accepta una funció de càrrega
- S'exporta amb nom `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: mostra directament el tauler de cerca i retorna la funció de tancament
- `source(lang)`: funció de càrrega que retorna una llista `[name, brief, href?]` o una Promise; es torna a cridar automàticament quan es canvia d'idioma
