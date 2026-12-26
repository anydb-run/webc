# Haen Arwyneb Nodweddu Maint Darlennu Peirindraidd

Haen arwyneb fectorol sy'n dangos nodiadau gwerthweddol amser real gyda phlân darlunio WebGPU. Ar sgriniau uchel-didrediad, mae'n aros yn glir, heb orffwysiad ymarferol o VRAM gwead na shader. Ar ôl i'r rhoddir gael ei hollwng, diddodir y nodyn yn awtomatig.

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

- `Dim3d(host, spec_li, opt?)`: `host` yw'r cymhlyg sy'n cario'r haen arwyneb; `spec_li` yw rhestr tblem nodweddu `[x, y, value_units, align, prefix]`, lle mae gwerthoedd `align` yn `0` (chwith-alinio), `1` (canol), `2` (dde-alinio), ac mae `prefix` yn dewisol (e.e., symbol diametr `Ø `).
- Dewisiadau `opt`: `span` (hyd ochr y ffin, diofyn `128`), `font_size` (maint ffont uned defnyddiwr SVG, diofyn `3.25`), `ink` (rhestr normalised RGB), `flip_y` (a newid cyfeiriad yr echelin Y i gyfaddawysio â phositif-i-fyny WebGPU, diofyn `true`), `count` (a gyfrif cynyddol yn dilyn cynnydd, diofyn `true`), `slide` (rhywymediad slyd-i-mewn, diofyn `1.6`), `decimals` (nifer lleoedd degol, diofyn `2`).
- `update(prog_li, unit?, alpha?)`: yn diweddaru rhifau a lleoliadau yn ôl cynnydd `0..1` fesul eitem a ffactor graddfa amser real; pan fo cynnydd yn agosáu at `1`, llyfnhau'n awtomatig at y gwerth terfynol manwl; sarchwilio ysgrifennu DOM pan nad oes newid; yn dychwelyd a ddigwyddodd diweddariad yn y ffram hon.
- Amodau ffin: dim olenni uned yn cael eu dangos; defnyddio rhifau lled cyson i atal dirgryniad cyfrif; pan fo trawsedd pob nodyn yn is na `0.002`, tynnir y nodyn `<svg>` yn awtomatig; gellir alw `unmount()` yn bwerus.
