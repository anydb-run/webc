# Ligte kodevertoningshouer met eenklik-kopieerfunksie

Ligte kodeblokke en enkellyn-opdragkassies met ’n subtiel gegradeerde, glasagtige voorkoms, met ingeboude `Copy`-ikoon-kopieerknoppies.

## Integrasiepunte

Wanneer slegs een teksblok vertoon word, gebruik `Code(dom, text)`. Taalidentifiseerders en binne-lyn-modusse kan weggelaat word. Wanneer die opdrag verander, roep `setText(next)` direk aan; die kopieerknoppie sal die opgedateerde inhoud lees. Wanneer die kodeblok verwyder word, roep `unmount()` aan om die kopieerinteraksie saam op te ruim.

## Gebruiksvoorbeelde

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parameters en teruggawes

- `dom`：Die gashernode waaraan dit geheg word
- `text`：Aanvanklike kodestring, wat later ter plekke bygewerk word deur `setText(text)`
- `lang`：Opsionele taalaanwyser
- `inline`：Of die kompakte enkellyn-opdragmodus aangeskakel moet word, standaard `false`
- Gee `[setText, unmount]` terug：Inhoud-bypwerkingsfunksie en ontkoppel- en skoonmaakfunksie
- Wanneer daar reeds 'n kode-knoop is, gebruik die benoemde uitvoer `codeCopy(root, code)` om 'n kopieerknoppie by die houer te voeg. Deur die teruggegee opruimingsfunksie aan te roep, kan die knoppie verwyder word terwyl die oorspronklike kode behoue bly.
