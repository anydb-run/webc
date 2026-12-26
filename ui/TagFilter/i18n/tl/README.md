# Dropdown para pumili at mag-filter ng mga card ayon sa tag

I-hydrate ang direktang inilabas ng server na `.TagFilter` dropdown (DOM structure ng `ui/Select`) para maging interactive na `Select`. Pagkatapos pumili ng tag, itago ang mga `.TlCard` na hindi tumutugma sa loob ng scope, pati na rin ang mga `.TlYear` na walang nakikitang card.

## Mga Pangunahing Punto ng Integrasyon

Ipasa sa `tagFilter(scope)` ang root node na naglalaman nang sabay ng filter bar at ng mga timeline card. Ang pag-filter ay nakakaapekto lamang sa container na ito. I-bind nang tig-isang beses ang pangunahing bar at ang drawer, at sa oras ng pagkasira, tawagin nang magkahiwalay ang kani-kanilang cleanup function. Opsyonal ang pangalawang parameter para tukuyin ang paunang napiling halaga ng tag; kung aalisin ito, lahat ang mapipili.

## Halimbawa ng paggamit

```js
// Ang scope na direktang inilabas o kinopya mula sa page ay naglalaman ng .TagFilter at .TlCard[data-tag]
const un = tagFilter(scope)
```

## Mga pamantayan

- Ang option node ay `.Opt[data-val]`; kung walang laman ang `data-val`, nangangahulugan itong lahat; ang `.OptTxt` ay pangalan ng tag, at opsyonal ang `.OptMeta` para sa bilang ng post
- Ang card na `.TlCard[data-tag]` ay mga tag slug na pinaghihiwalay ng espasyo
- Ibabalik ang unmount function; maaaring tawagin ulit para sa kinopyang drawer content, at magkakaroon ang bawat isa ng sariling independiyenteng pag-filter
