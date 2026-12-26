# Ciseal chomhshuite nótaí tomaid do léaráidí innealtóireachta

Ciseal veictear chomhshuite a thaispeánann nótaí uimhriúla in am fíor i gcomhar le hachar cruthaithe WebGPU. Fanann sí soiléir ar scátháin ard-réiteach, gan chosnamh cuimhne teicseire bhreise ná costais ghéaraighéara; díorthaítear na nodanna go huathoibríocht nuair a mbíonn an scála tarraingthe isteach.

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

- `Dim3d(host, spec_li, opt?)`: is é `host` an t-aonad a iompraíonn an ciseal chomhshuite; is asclann tairbhíochán nótaí `spec_li` `[x, y, value_units, align, prefix]`, áit a nglacann `align` `0` (líneáil ar chlé), `1` (i lár), `2` (líneáil ar dheis), agus `prefix` roghnach (m.sh. an tsiombail trasgheachta `Ø `).
- Roghanna `opt`: `span` (fad taobh an fhráma amhairc, réamhshuim `128`), `font_size` (méid an fhónta i n-aonaid úsáideora SVG, réamhshuim `3.25`), `ink` (asclean RGB normalaithe), `flip_y` (an fliuchfar an ais Y chun a bheith ag teacht le treoshuíomh WebGPU áit a bhfuil an treo uas-threo dearfach, réamhshuim `true`), `count` (an gcomhaireofar de réir casta, réamhshuim `true`), `slide` (éagán sáile, réamhshuim `1.6`), `decimals` (líon na n-ádaimh deachúla, réamhshuim `2`).
- `update(prog_li, unit?, alpha?)`: nuashonraíonn sé na huimhreacha agus na suíomh de réir casta `0..1` in aghaidh gach eitear agus fachtóir scála am-fíor; nuair a bhíonn an casta ag teacht in aice le `1`, greamóidh sé go huathoibríocht ar an luach deiridh cruinn; leagtar as scríobhachtaí DOM nuair nach bhfuil aon athrú ann; filltear an bhfuil nuashonrú tarlaithe sa fhreám seo.
- Coinníollacha teorann: ní thaispeántar iolair aonaid; úsáidtear digití comhleitheadacha chun tarcham comhaireachta a sheachaint; nuair nach bhfuil trédhearcacht na nótaí go léir níos airde ná `0.002`, baintear an nod `<svg>` go huathoibríocht; is féidir `unmount()` a ghlaoch go comhionannach.
