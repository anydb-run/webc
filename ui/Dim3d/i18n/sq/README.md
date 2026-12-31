# Shtresa shënimesh matuese për vizatim inxhinierik

Shtresë vektoriale që shfaq shënimet numerike në kohë reale mbi sipërfaqen e vizatimit WebGPU. Mbahet e qartë në ekrane me rezolucion të lartë, pa kosto shtesë të memorieve të tekstureve dhe të shaderave; kur shkalla të tërhiqet, nyjet hiqen automatikisht.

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

- `Dim3d(host, spec_li, opt?)`: `host` është kontejneri mbi të cilën mbahet shtresa; `spec_li` është rresht tupleve shënimesi `[x, y, value_units, align, prefix]`, ku `align` merri `0` (majtas), `1` (qendër), `2` (djathtas), `prefix` është opsionale (p.sh. simboli i diametrit `Ø `).
- Opsionet `opt`: `span` (gjësia e kornizës së pamjes, parazgjedhje `128`), `font_size` (madhësia e fskesës në njësi të përdoruesit SVG, parazgjedhje `3.25`), `ink` (rresht RGB normalizuar), `flip_y` (a të invertohet boshti Y për të përputhur WebGPU me lartësi pozitive, parazgjedhje `true`), `count` (a të llogaritet rrëshqitshmëri me progresin, parazgjedhje `true`), `slide` (zbatim hyrjeje, parazgjedhje `1.6`), `decimals` (numri i shifrave dhjetore, parazgjedhje `2`).
- `update(prog_li, unit?, alpha?)`: përditëson numrat dhe pozicionet sipas progresit `0..1` për secilën dhe faktorit të shkallës në kohë reale; kur progresi të jetë afër `1`, thithet automatikisht te vlera e saktë përfundimtare, pa ndryshime kalohet mbi shkrirjen në DOM; kthen nëse ka ndodhur përditësim në këtë kornizë.
- Kushtet e kufirit: nuk shfaqet sufiksi i njësive, përdorin numra me gjerësi të barabartë për të shmangur dridhjen e numërimit; kur transparencat e të gjitha shënimeve të jenë jo më të larta se `0.002`, nyja `<svg>` hiqet automatikisht; `unmount()` mund të thërrilet idempotentisht.
