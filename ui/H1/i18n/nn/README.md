# Midtstilt metallisk gradienttittelhovud

Brukast for ei midtstilt hovudtittel og undertittel øvst på sida, med ei fin metallisk gradient og lett typografi i undertittelen.

## Brukareksempel

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Eit minimalistisk komponentbibliotek for fleire plattformer')
```

## Parametrar og returverdi

- `dom`：Vertsnoden som elementet festast til
- `title`：Teksten i hovudtittelen
- `brief`：Teksten i undertittelen
- Returnerer `[setTitle, setBrief, unmount]`：Funksjonar for å oppdatere tittelen, oppdatere undertittelen og fjerne/rydde opp
