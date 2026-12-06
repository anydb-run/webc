# Ligte kodevertoningshouer met eenklik-kopieerfunksie

Ligte kodeblokke en enkellyn-opdragkassies met ’n subtiel gegradeerde, glasagtige voorkoms, met ingeboude `Copy`-ikoon-kopieerknoppies.

## Gebruiksvoorbeelde

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parameters en teruggawes

- `dom`：Die gashernode waaraan dit geheg word
- `textGet`：Kode-string of ’n waardeverkrygingsfunksie wat ’n string teruggee `() => string`
- `lang`：Opsionele taalaanwyser
- `inline`：Of die kompakte enkellyn-opdragmodus aangeskakel moet word, standaard `false`
- Gee `[setText, unmount]` terug：Inhoud-bypwerkingsfunksie en ontkoppel- en skoonmaakfunksie
