# Vincular bidireccionalment l'emmagatzematge local amb l'estat de la pàgina

Al navegador, vincula el nom d'una clau amb una cadena. Reutilitza [store](https://webc.site/zh/ui/store) per llegir i escriure a `localStorage`, [rx](https://webc.site/zh/ui/rx) per sincronitzar instàncies de la mateixa pàgina i [dom](https://webc.site/zh/ui/dom) per compartir l'escolta d'events de `storage` entre pestanyes.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` rep un nom de clau no buit i una funció d'actualització. En la primera vinculació, crida immediatament `apply(value)`. Si no hi ha cap registre o l'emmagatzematge no està disponible, passa una cadena buida.
- `save(value)` escriu la cadena i notifica les altres vinculacions amb el mateix nom, sense escriure de tornada a l'origen. Si el valor és idèntic, no envia cap notificació. Quan una altra pestanya modifica o esborra el registre, torna a llegir aquesta clau.
- Fes servir noms de clau diferents per a camps diferents. Encara que l'emmagatzematge no estigui disponible, es poden sincronitzar les instàncies ja muntades de la pàgina actual.
- `unbind()` treu la vinculació i desactiva la funció d'escriptura retornada en aquesta crida. Es pot invocar diverses vegades.
