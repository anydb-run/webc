# Single-select dropdown na sumusuporta sa paghahanap ayon sa pangalan, maikling code, at alias

Maglagay ng keyword upang i-filter ang mga opsyon, gumamit ng arrow keys at Enter para kumpirmahin, o pumili gamit ang mouse o touchscreen. Kinakansela ng Esc ang pag-edit at ibinabalik ang orihinal na opsyon. Kapag umalis sa input box, awtomatikong makukumpirma ang eksaktong tumutugmang nilalaman. Ginagamit ng overlay ang [dropPanel](https://webc.site/zh/ui/dropPanel) para sa pagpoposisyon, at ang mahabang listahan ay gumagamit muli ng virtual scrollbar ng [Scroll](https://webc.site/zh/ui/Scroll), at nag-aayos ng taas ayon sa nilalaman pagkatapos ng pag-filter.

```js
const city = SelectSearch(form)
city.init('Lungsod', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Paliparan', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- Naka-mount ang `SelectSearch(dom, onChange?, anchor?)` sa loob ng `dom`. Kapag kinumpirma ng user ang bagong opsyon, tinatawag ang `onChange(value)`. Default na kasinglapad ng input ang floating layer, at maaari ring ipasa ang pinagsamang row ng form bilang elementong pag-aalign.
- Ina-update ng `init(label, item_li, value?)` nang in-place ang label at mga opsyon. Ang bawat item ay `[natatanging halaga, pangalan, short code?, listahan ng alias?]`, gumagamit ng string ang lahat ng field, at ang listahan ng alias ay array ng string. Sinusuportahan ng pangalan ang partial match, samantalang ang short code at mga alias ay sumusuporta sa prefix match. Kapag may nakatakdang short code, ipinapakita ito pagkatapos piliin, at lumulutang sa itaas ang pangalan.
- Kapag tinanggal ang `value`, pinapanatili ang kasalukuyang pinili; kapag invalid, pipiliin ang unang item. Dinidisable ng walang laman na listahan ang input box. Pinapanatili ng pag-update ng listahan ang keyword na kasalukuyang ini-type.
- Ang `input` ay native na input box. Ibinabalik ng `getVal()` ang nakumpirmang value, at walang laman na string kapag walang laman ang listahan. Ipinapahiwatig ng `isEditing()` na may kasalukuyang hindi pa nakukumpirmang input.
- Nagse-set ng opsyon ang `setVal(value, notify = false)`, at hindi nagti-trigger ng callback bilang default. Hindi pinapansin ang mga value na wala.
- Isinasara ng `unmount()` ang floating layer at nililinis ang mga node, listener, at subscription sa wika.
