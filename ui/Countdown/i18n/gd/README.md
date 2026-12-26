# Cunntadh sìos cearcallach

Gabhaidh an t-arc dubh giorrachadh le ùine, agus nochdaidh an àireamh de dh'ìogan a tha air fhàgail aig meadhan a' chearcall. Faodar a chur ri taobh teacsa putain, no a chleachdadh leis fhèin.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` a' tilleadh gnìomh tòiseachaidh agus gnìomh dì-cheangail. Nuair a thèid a thòiseachadh, thèid an t-ais-thilleadh a chur às a' bhad, agus an uair sin thèid ùrachadh a dhèanamh a h-uile diog; nuair a bheir e crìoch, thèid `0` a chur mar ais-thilleadh agus thèid am cearcall a falach.
- `init(seconds, end?)` a' gabhail an àireamh iomlan de dh'ìogan agus, ma thèid a thaghadh, prìomh-lorg ùine (ann am millidhiogan) airson crìoch. Mura tèid prìomh-lorg ùine a thoirt seachad, tòisichidh a' chunntadh bho làthair an ùine. Nuair a thèid cunntadh sìos a bha ann mar-thà ath-thòiseachadh, thoir seachad an àireamh iomlan de dh'ìogan agus am prìomh-lorg ùine a bh' ann roimhe; cumaidh an t-arc air adhart bhon adhartas làithreach.
- Ma thèid `init` a ghairm a-rithist, cuiridh e às don chunntadh a bh' ann roimhe. `init(0)` a' crìochnachadh sa bhad, agus `unmount()` a' glanadh an t-ùineadair agus a' toirt air falbh am cearcall.
