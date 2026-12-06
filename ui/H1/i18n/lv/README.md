# Centrēts metāliskās pārejas virsraksta galviņš

Domāts centrētam lielajam virsrakstam un apakšvirsrakstam lapas augšdaļā, ar smalku metāliskās pārejas efektu un viegla biezuma noformējumu.

## Lietošanas piemērs

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimāla daudzplatformu komponentu bibliotēka')
```

## Parametri un atgriežamā vērtība

- `dom`: pieslēgšanas saimniekmezgls
- `title`: galvenā virsraksta teksts
- `brief`: apakšvirsraksta teksts
- Atgriež `[setTitle, setBrief, unmount]`: virsraksta atjaunināšana, apakšvirsraksta atjaunināšana un atinstalēšanas tīrīšanas funkcija
