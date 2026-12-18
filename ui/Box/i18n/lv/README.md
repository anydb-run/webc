# Modalais uznirstošais logs (atbalsta aizsegumu, aizvēršanas pogu un aizvēršanu ar taustiņu Esc)

Centrēta miglotā stikla modālā uzpeldošā kārtne, kas atbalsta pielāgotu karšu saturu, aizkara noklikšķināšanu un aizvēršanu ar taustiņu `Esc`.

## Lietošanas piemērs

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Norāžu saturs')
  $add(card, title)
  return () => {}
})
```

## Parametru apraksts

- render(card, boxClose): pievieno uznirstošā loga saturu un var atgriezt tīrīšanas slēdzi
- dom: pievieno mērķa konteinerim, pēc noklusējuma izmanto `$root()`
- `cls`: papildu klases nosaukums, kas tiek pievienots saknes mezglam `.Box` (piemēram, `Wide` — plata uznirstošā loga klase)
- atgriezeniskā saite, kas tiek izsaukta pēc uznirstošā loga aizvēršanas
- `closable`: vai atļaut aizvēršanu no aizkara, aizvēršanas pogas un taustiņa `Esc`; noklusējuma vērtība ir `true`
