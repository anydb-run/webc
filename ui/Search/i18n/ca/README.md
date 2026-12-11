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

// Mètode 2: combinar amb $i18n per enviar activament la llista més recent (efecte immediat mentre el panell estigui obert)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Paràmetres i exportació

- Per defecte, exporta `Search(dom, source, pop_dom, onPick)`: munta el botó de cerca i els drecers globals i retorna `[setList, unmount]`
- Exporta per nom `searchOpen(pop_dom, source, onPick, onClose)`: mostra directament el panell de cerca i retorna la funció de tancament
- `source`: admet un array de llistes `[name, brief, href?]` o una funció de càrrega dinàmica `(lang) => list | Promise<list>`
