# Centrēta iespiestā gradienta virsraksta galviņa

Domāts centrēta liela virsraksta un apakšvirsraksta kombinācijai lapas augšdaļā; ar `background-clip: text` un Crisp iekšējo ēnu tiek panākta skaidra gravēta faktūra.

## Pievienošanas pamatprincipi

Pēc piesaistīšanas izsauciet `init(title, brief?)`, lai sinhroni iestatītu virsrakstu un apakšvirsrakstu. Ja otrais parametrs tiek izlaists, apakšvirsraksts tiek izdzēsts. Mainot valodu, saglabājiet sākotnējo mezglu; kad lapa tiek iznīcināta, izsauciet `unmount()`.

## Lietošanas piemērs

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimāla daudzplatformu komponentu bibliotēka')
```

## Parametri un atgriežamā vērtība

- `dom`: pieslēgšanas saimniekmezgls
- `title`: galvenā virsraksta teksts
- `brief`: apakšvirsraksta teksts
- Atgriež `[init, unmount]`, ko izmanto satura atjaunināšanai un komponenta atinstalēšanai
