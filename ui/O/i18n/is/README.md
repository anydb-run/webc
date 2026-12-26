# Undirfyrirsögn hluta með bláum hring

Létt kaflaheiti með tómum bláum hring í litnum `#0071e3` sem merki, með stuðningi við að festa rauf fyrir viðbótarstýringar hægra megin.

## Helstu upplýsingar við innleiðingu

Það nægir að senda `O(dom, title)` til að búa til kaflaheiti. Ef þarf að setja aðgerðarhnappa hægra megin, gefa upp `rightRender(extra)` og skila falli sem losar við atburðatengingar sem afturkallunarfalli til heitifærisins til hreinsunar. Þegar `setTitle(text)` uppfærir heitið er efnið hægra megin haldið óbreytt.

## Notkunardæmi

```js
const [setTitle, unmount] = O(section_el, 'Íhlutaskjöl')
```

## Viðföng og skilagildi

- `dom`: Hýsihnútur til festingar
- `title`: Texti fyrirsagnar
- `rightRender(extra)`: Valfrjálst fall sem teiknar raufina hægra megin og getur skilað hreinsifalli
- Skilar `[setTitle, unmount]`: Uppfærslufalli fyrirsagnar og hreinsifalli við affestingu
