# Rol af om te verberg, rol op om te vertoon

Monitor die rolrigting van die container en aktiveer, met 'n ontrissingsdrempel, die toestand waarin die navigasiebalk of zwevende werkbalk ingetrek of vertoon word.

## Aandagpunte by integrasie

Die verpligte parameters is die rolbehouer en `onChange(hidden, floated)`. `offset` bepaal waar die zweefposisie begin, en `delta` bepaal hoeveel gescrol moet word voordat die sigbaarheid verander. Die terugroepfunksie word slegs geaktiveer wanneer die status verander; wanneer die bladsy verlaat word, roep die teruggegee ontkoppelingsfunksie aan.

## Gebruiksvoorbeeld

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parameters en terugwaardes

- `scroll_view`: die element wat as die rol-monitoringcontainer dien
- `onChange(hide)`: 'n terugroepfunksie vir toestandsveranderinge; rol af en verberg stuur `true`, rol op en vertoon stuur `false`
- `offset = 48`: die veiligheidsdrempel bo-aan; die balk word altyd vertoon wanneer die rolafstand hierdie waarde nie oorskry nie
- `delta = 6`: die ontrissingsstapdrempel; klein skommelings word gefiltreer om herhaalde flitsvertonings te voorkom
- Gee die skoonmaakfunksie `unmount()` terug, wat gebruik word om die rol-monitoring af te koppel
