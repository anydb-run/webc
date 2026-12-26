# Nadlego dimenzijskih označb v tehničnem risanju

Vektorska nadlego za prikaz realnočasovnih označb vrednosti na risni ravnini WebGPU. Na zaslonih z visoko gostoto pikslov ohranja ostrost, brez dodatnih stroškov teksturnega VRAM in sencerja; ko je merilna pravillica zložena, se vozlišče samodejno odloži.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` je vsebnik za nadlego; `spec_li` je poljur oznak `[x, y, value_units, align, prefix]`, kjer `align` prevzame `0` (levo poravnano), `1` (sredinsko), `2` (desno poravnano); `prefix` je izbirno (npr. simbol premera `Ø `).
- Možnosti `opt`: `span` (dolžina ogledalnega roba, privzeto `128`), `font_size` (velikost pisave v uporabniških enotah SVG, privzeto `3.25`), `ink` (normalizirano RGB polje), `flip_y` (ali se os Y obrne, da ustreza WebGPU, kjer je gor pozitivno, privzeto `true`), `count` (ali se številke sproti spreminjajo z napredkom, privzeto `true`), `slide` (odmik drsenja, privzeto `1.6`), `decimals` (število decimalnih mest, privzeto `2`).
- `update(prog_li, unit?, alpha?)`: posodobi vrednosti in položaje glede na napredek vsakega elementa v območju `0..1` in realnočasovni razmerje; ko napredek približuje `1`, se samodejno pripenja na natančno končno vrednost; če ni sprememb, se preskoči zapis v DOM; vrne, ali se v tekočem okviru zgodila posodobitev.
- Mejni pogoji: naziv enote se ne prikaže; za preprečevanje tresenja ob števanju se uporabijo pisave s fiksno širino; ko je prozornost vseh oznak enaka ali manjša od `0.002`, se vozlišče `<svg>` samodejno odstrani; `unmount()` se lahko idempotentno pokliče.
