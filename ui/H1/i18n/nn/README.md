# Sentrert pregtrykt gradvis tittelhovud

Ein sentrert kombinasjon av stor hovudtittel og undertittel øvst på sida, som ved hjelp av `background-clip: text` og Crisp-innarskugge gjev ei tydeleg, gravert pregkvalitet.

## Brukareksempel

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Eit minimalistisk komponentbibliotek for fleire plattformer')
```

## Parametrar og returverdi

- `dom`：Vertsnoden som elementet festast til
- `title`：Teksten i hovudtittelen
- `brief`：Teksten i undertittelen
- Returnerer `[setTitle, setBrief, unmount]`：Funksjonar for å oppdatere tittelen, oppdatere undertittelen og fjerne/rydde opp
