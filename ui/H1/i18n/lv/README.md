# Centrēta iespiestā gradienta virsraksta galviņa

Domāts centrēta liela virsraksta un apakšvirsraksta kombinācijai lapas augšdaļā; ar `background-clip: text` un Crisp iekšējo ēnu tiek panākta skaidra gravēta faktūra.

## Lietošanas piemērs

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimāla daudzplatformu komponentu bibliotēka')
```

## Parametri un atgriežamā vērtība

- `dom`: pieslēgšanas saimniekmezgls
- `title`: galvenā virsraksta teksts
- `brief`: apakšvirsraksta teksts
- Atgriež `[setTitle, setBrief, unmount]`: virsraksta atjaunināšana, apakšvirsraksta atjaunināšana un atinstalēšanas tīrīšanas funkcija
