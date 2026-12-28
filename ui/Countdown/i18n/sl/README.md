# Odštevanje v krogu

Črni lok se sčasoma krajša, v središču pa se prikazuje preostalo število sekund. Lahko se postavi ob besedilo gumba ali uporablja samostojno.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` vrne funkcijo za zagon in funkcijo za odstranitev. Ob zagonu se takoj izkliče povratni klic, nato se vrednost posodablja enkrat na sekundo; ob koncu se izkliče povratni klic z vrednostjo `0` in krog se skrije.
- `init(seconds, end?)` sprejme skupno število sekund in neobvezni časovni žig konca (v milisekundah). Če časovni žig ni naveden, se odštevanje začne takoj. Za nadaljevanje že začetega odštevanja prenesite prejšnje skupno število sekund in časovni žig konca; lok bo ohranil trenutni napredek.
- Ponovni klic `init` nadomesti prejšnje odštevanje. `init(0)` ga takoj konča, `unmount()` pa počisti časovnik in odstrani krog.
