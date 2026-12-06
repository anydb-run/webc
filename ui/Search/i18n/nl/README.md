# Globale zoekcommandopaneelcomponent

Ronde zoekknop met matglas-effect, gekoppeld aan een pop-upfilterpaneel, met ondersteuning voor de sneltoetsen `/` en `Cmd+K`, selectie met de pijltjestoetsen en een adaptieve lay-out voor het soft-toetsenbord op mobiele apparaten.

## Gebruiksvoorbeeld

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Component met één klik kopiëren', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parameters en exports

- Standaard export `Search(dom, listGet, pop_dom, onPick)`: monteert de zoekknop en de globale sneltoetsen, retourneert `unmount()`.
- Genoemde export `searchOpen(pop_dom, listGet, onPick, onClose)`: opent het zoekpaneel direct en retourneert een sluitfunctie.
- `listGet`: ondersteunt een array of een synchrone/asynchrone functie die een lijst in de vorm `[name, brief, href?]` retourneert.
