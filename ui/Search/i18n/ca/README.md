# Component de cerca de la paleta de comandes global

Botó de cerca circular de vidre esmerilat amb panell de filtratge emergent, amb suport per als drecers `/` i `Cmd+K`, actualització automàtica de la font de dades de cerca en canviar d'idioma sense refrescar, selecció amb les fletxes amunt i avall del teclat i disseny adaptatiu al teclat virtual en dispositius mòbils.

## Punts clau d'integració

Obriu el panell per començar a introduir text. El component carrega simultàniament el mòdul de llista de cerca i les dades; mentre s'espera, mostra `Load`. En cas d'error, es pot tornar a intentar. En seleccionar un resultat, `onPick(item)` rep l'entrada completa, i l'aplicació decideix com navegar. Si només voleu obrir el panell una vegada, crideu `searchOpen` i desen la funció de tancament que retorna.

## Exemple d'ús

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Si les dades provenen del diccionari del component, podeu inicialitzar directament dins del callback del diccionari. Quan canviï l'idioma, torneu a cridar `init`; el panell obert actualitzarà els resultats amb la nova llista i conservarà el terme de cerca.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

En tancar la pàgina, crideu primer `un_i18n()` per cancel·lar la subscripció externa i, a continuació, `unmount()` per tancar el panell i alliberar les dreceres.

## Paràmetres i exportació

- Crideu `Search(dom, pop_dom, onPick?)` per muntar el botó de cerca i les dreceres; retorna `[init, unmount]`. Utilitzeu `init(sourceGet)` per establir o substituir la funció de càrrega.
- Exportació anomenada `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: obre directament el panell de cerca i retorna la funció de tancament
- `sourceGet(lang, signal)` rep un codi d'idioma i, opcionalment, un senyal de cancel·lació, i retorna una matriu d'entrades o un Promise que es resol en aquesta matriu. Cada entrada és `[name, brief, href?]`, és a dir, nom, descripció breu i enllaç opcional. Si no hi ha resultats, retorna `[]`. En canviar d'idioma, de font de dades o en tancar el panell, es cancel·la el senyal antic; els resultats que arribin tard no substituiran la llista nova.
- `onPick(item)` rep l'entrada completa seleccionada i no cal retornar cap valor. El component tanca immediatament el panell després de cridar-la.
