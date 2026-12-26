# Inženiertehnikas attēlošanas izmēru anotācijas pārklājuma slānis

Vektoru pārklājuma slānis reāllaika skaitlisko anotāciju rādīšanai, strādājot ar WebGPU attēlošanas plakni. Augstas izšķirtspējas ekrānos saglabā asumu, bez papildu tekstūru atmiņas un shaderu slodzes; pēc lineāla atvilkšanas automātiski izņem mezglus.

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

- `Dim3d(host, spec_li, opt?)`: `host` ir konteiners, kas satur pārklājuma slāni; `spec_li` ir anotāciju tuple masīvs `[x, y, value_units, align, prefix]`, kur `align` pieņem vērtību `0` (kreisajā pusē), `1` (centrā) vai `2` (labajā pusē); `prefix` ir fakultatīvs (piem., diametra simbols `Ø `).
- Iestatījumi `opt`: `span` (skatīšanas rāmja malas garums, noklusējumā `128`), `font_size` (SVG lietotāja vienību fonta izmērs, noklusējumā `3.25`), `ink` (RGB normēts masīvs), `flip_y` (vai apgriezt Y asi, lai atbilstu WebGPU konvencijai, kur uz augšu ir pozitīvā virziena, noklusējumā `true`), `count` (vai rādīt skaitīšanu, kas virzās kopā ar progresu, noklusējumā `true`), `slide` (ieslīdēšanas nobīde, noklusējumā `1.6`), `decimals` (decimāldaļas ciparu skaits, noklusējumā `2`).
- `update(prog_li, unit?, alpha?)`: katram elementam, balstoties uz `0..1` progresu un reāllaika mēroga koeficientu, atjaunina skaitļus un pozīcijas; kad progress tuvojas `1`, automātiski nostiprina uz precīzu gala vērtību, bez izmaiņām attālo DOM rakstīšanu; atgriež, vai šajā kadā notika atjauninājums.
- Robežnosacījumi: vienības pievienotais simbols netiek rādīts, izmantot monospace ciparus, lai izvairītos no skaitīšanas trīces; ja visa anotācija caurredzamība ir neaugstāka par `0.002`, automātiski noņem `<svg>` mezglu; `unmount()` var izsaukt idempendenti.
