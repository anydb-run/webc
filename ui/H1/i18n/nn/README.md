# Sentrert pregtrykt gradvis tittelhovud

Ein sentrert kombinasjon av stor hovudtittel og undertittel øvst på sida, som ved hjelp av `background-clip: text` og Crisp-innarskugge gjev ei tydeleg, gravert pregkvalitet.

## Viktige punkt ved integrering

Etter montering kallar du `init(title, brief?)` for å setje tittel og undertittel synkront. Dersom den andre parameteren utelètast, blir undertittelen tømd. Ved språkskifte blir den opphavlege noden halden att, og når sida blir øydelagd, kallar du `unmount()`.

## Brukareksempel

```js
const [init, unmount] = H1(host)
init('WebC', 'Eit minimalistisk komponentbibliotek på tvers av plattformar')
```

## Parametrar og returverdi

- `dom`：Vertsnoden som elementet festast til
- `title`：Teksten i hovudtittelen
- `brief`：Teksten i undertittelen
- Returnerer `[init, unmount]`, som kan brukast til å oppdatere innhaldet og avmontere komponenten
