# Perjungti vieną nustatymą

Spustelėjus tekstą, spustelėjus jungiklį arba sutelkus dėmesį ir paspaudus tarpo klavišą, nustatymas perjungiamas. Jungiklis naudoja natūralų žymimąjį laukelį, palaiko formos siuntimą, atstatymą ir klaviatūros valdymą.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Esamas avataras')
```

- `Switch(dom, checked, onChange)` pagal numatytuosius nustatymus yra išjungtas. Kai naudotojas perjungia, iškviečiamas pasirinktinis `onChange(checked)`, perduodant loginę reikšmę.
- `init(text)` nustato matomą žymę ir ekrano skaitytuvo pavadinimą. Keičiant kalbą galima iškviesti dar kartą; jungiklio būsena lieka nepakitusi.
- Būsenai nuskaityti arba nustatyti naudokite `input.checked`. Reikšmės priskyrimas kode neleidžia atgalinio iškvietimo. Nustatę `input.disabled = true`, galite laikinai išjungti jungiklį.
- Iškvieskite `unmount()`, kad pašalintumėte mazgą ir įvykių klausytuvus.
