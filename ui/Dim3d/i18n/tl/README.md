# Overlay ng Anotasyon ng Sukatan sa Pagguhit Teknikal

Isang vector overlay na nagpapakita ng real-time na numerikal na anotasyon na pagsama-sama sa pagguhit na plano ng WebGPU. Mananatiling malinaw sa mataas na resolusyon na screen, walang karagdagang gastos sa texture memory at shader, at awtomatikong naaalis ang node pagkatapos maipako ang ruler.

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

- `Dim3d(host, spec_li, opt?)`: ang `host` ay konteyner na nagdadala ng overlay; ang `spec_li` ay array ng annotation tuples na `[x, y, value_units, align, prefix]`, kung saan ang `align` ay `0` (left-align), `1` (gitnang posisyon), `2` (right-align), at ang `prefix` ay opsyonal (hal. simbolo ng diyametro `Ø `).
- Mga opsyon ng `opt`: `span` (haba ng gilid ng viewbox, default na `128`), `font_size` (laki ng font sa SVG user unit, default na `3.25`), `ink` (normalized na RGB array), `flip_y` (kung ibabalik ang Y-axis upang magsama sa WebGPU na ang pataas ay positibo, default na `true`), `count` (kung may rolling count na sumusunod sa progreso, default na `true`), `slide` (slide-in offset, default na `1.6`), `decimals` (bilang ng desimal na puwesto, default na `2`).
- `update(prog_li, unit?, alpha?)`: ina-update ang numero at posisyon batay sa bawat `0..1` na progreso at real-time na scale factor; kapag malapit na ang progreso sa `1`, awtomatikong nakakabit sa eksaktong final na halaga; kapag walang pagbabago, nalalaktahan ang pagpasulat sa DOM; nagbabalik kung may nangyaring update sa frame na ito.
- Mga kondisyon sa hangganan: hindi ipapakita ang sufixo ng yunit; ginagamit ang monospace na numero upang maiwasan ang paghahakbang ng pagbilang; kapag ang transparency ng lahat ng mga label ay hindi hihigit sa `0.002`, awtomatikong tatanggalin ang `<svg>` node; ang `unmount()` ay maaaring tumawag nang idempotent.
