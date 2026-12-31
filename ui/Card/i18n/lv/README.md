# Bezšuvju matēta stikla kartītes un saraksti

Daļēji caurspīdīgas stikla tekstūras saites/darbības kartītes un adaptīvs režģa saraksts; novietojot kursoru, labajā pusē parādās smalka bultiņa, un tiek atbalstīts aktivizētā stāvokļa izcelšana.

## Pievienošanas pamatprincipi

Izsaucot `Card(dom)` piesaistīšanai, bet, izmantojot `init(item_li, index?)` parastu saites parādīšanai, pārlūkprogramma veic pāreju. Pēc `onPick(item, index)` nodošanas noklikšķināšana vispirms maina atlasīto elementu, pēc tam izsaukumam tiek nodoti sākotnējais ieraksts un indekss, un navigāciju apstrādā lietojumprogramma. Lai noņemtu izcelšanu, izmantojiet `setActive(-1)`, un, atstājot lapu, izsauciet `unmount()`.

## Lietošanas piemērs

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Viena klikšķa kopēšanas komponents', '/Copy']], 0)
```

## Parametri un eksports

- `Card(dom, onPick?)` atgriež `[init, setActive, unmount]`. Katrs elements ir formātā `[name, brief, href?]`. Ja `init` indekss tiek izlaists, joprojām derīgā atlasītā pozīcija tiek saglabāta.
- Nosaukts eksports `cardOne(dom, name, brief, href, onTap)`：pievieno vienu kartīti un atgriež `unmount()`
- `.Card > .Name` izmanto horizontālu elastīgo izkārtojumu un atļauj rindu pārnesi, lai statusa etiķetes varētu izvietot blakus virsrakstam
- `.Card.Draft`：melzītes stāvokļa variants, izmanto tievu pārtrauktu rāmi baltmeda krāsā un gaišu, siltu stikla pamatnes krāsu, lai attīstības režīmā atšķirtu nepublicētus ierakstus
