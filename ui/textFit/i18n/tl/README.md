# Pag-angkop ng Sukat ng Teksto

Gumagamit ng offscreen canvas sa pagsukat at dynamic programming sa paghahati ng linya upang awtomatikong kalkulahin ang pinakabalanseadong sukat ng teksto na angkop sa lapad ng container, nang walang DOM reflow.

## Mga Pangunahing Punto ng Integrasyon

Ang default na export ay `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Binabalik ang `[sync, stop]`. Kapag may `prop` na naipasa, isusulat sa tinukoy na CSS variable (hal. `'--hero-size'`); kapag iniwal, direktang isusulat sa `fontSize`.

Nakakomputa agad ang komponente kapag itinatag nito, at ginagamit ulit ang `watchLayout` mula sa `dom/resize.js` upang sabay-sabay mong mapanatili ang `ResizeObserver`, `document.fonts.ready`, at `loadingdone`; tukuyin ang `sync()` upang i-refresh pagkatapos magbago ang teksto o wika. I-i-skip ang update kung walang nilalaman o ang lapad ng container ay `0`. Kapag tinukoy ang `stop()`, maghihiwalay ang mga listener at mabubura ang mga isinulat na inline style o variable.

Ang `ui/textFit/fit.js` ay puro algorithm na entry na hindi umaasar sa DOM, maaaring i-import nang mag-isa at i-reuse sa panahon ng testing o build.

## Mga Halimbawa ng Paggamit

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Manuwal na pag-trigger pagkatapos magbago ang teksto
sync()
// Linisin kapag nag-unmount
stop()
```

## Mga Parameter at Binabalik na Halaga

- `el`: Element ng teksto na kailangan ng awtomatikong sukat
- `min_size = 16`: Pinakamaliit na sukat ng teksto (px)
- `max_size = 26`: Pinakamalaking sukat ng teksto (px)
- `prop = ''`: Pangalan ng layuning CSS variable; kung walang halaga, isusulat sa `el.style.fontSize`
- `max_lines = 4`: Pinakamaraming payo na linya
- Binabalik na `[sync, stop]`: manuwal na pagkakalkula at idempotent na paglilinis
