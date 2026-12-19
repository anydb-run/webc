# Kruhový odpočet

Čierny kruhový oblúk sa s časom skracuje a v strede sa zobrazuje zostávajúci počet sekúnd. Možno ho umiestniť vedľa textu tlačidla alebo ho používať samostatne.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` vráti funkciu na spustenie a funkciu na odmontovanie. Pri spustení sa volá okamžite, potom sa aktualizuje raz za sekundu a po skončení sa volá s hodnotou `0` a kruh sa skryje.
- `init(seconds, end?)` prijíma celkový počet sekúnd a voliteľný časový razník ukončenia (v milisekundách). Ak sa časový razník neuvádza, odpočet sa spúšťa od aktuálneho okamihu. Pri obnovení existujúceho odpočtu sa odovzdá pôvodný celkový počet sekúnd a časový razník ukončenia, pričom oblúk si zachová aktuálny postup.
- Ďalšie volanie `init` nahradí predchádzajúci odpočet. `init(0)` ho ukončí okamžite a `unmount()` vymaže časovač a odstráni kruh.
