# Bezšuvju matēta stikla kartītes un saraksti

Daļēji caurspīdīgas stikla tekstūras saites/darbības kartītes un adaptīvs režģa saraksts; novietojot kursoru, labajā pusē parādās smalka bultiņa, un tiek atbalstīts aktivizētā stāvokļa izcelšana.

## Lietošanas piemērs

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Komponentes kopēšana ar vienu klikšanos', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametri un eksports

- Noklusējuma eksports `Card(dom, item_li, onPick)`：pievieno kartīšu režģi, kur katra vienums ir `[name, brief, href?]`, un atgriež `[setList, unmount, setActive]`
- Nosaukts eksports `cardOne(dom, name, brief, href, onTap)`：pievieno vienu kartīti un atgriež `unmount()`
