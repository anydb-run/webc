# Undirfyrirsögn hluta með bláum hring

Létt kaflaheiti með tómum bláum hring í litnum `#0071e3` sem merki, með stuðningi við að festa rauf fyrir viðbótarstýringar hægra megin.

## Notkunardæmi

```js
const [setTitle, unmount] = O(section_el, 'Íhlutaskjöl')
```

## Viðföng og skilagildi

- `dom`: Hýsihnútur til festingar
- `title`: Texti fyrirsagnar
- `rightRender(extra)`: Valfrjálst fall sem teiknar raufina hægra megin og getur skilað hreinsifalli
- Skilar `[setTitle, unmount]`: Uppfærslufalli fyrirsagnar og hreinsifalli við affestingu
