# Magaan na virtual na nakaapatong scrollbar container

Itago ang orihinal na scrollbar at iguhit ang mga nakaangat na maaaring i-drag na slider sa parehong horizontal at vertical na axis.

## Mga Pangunahing Punto sa Pag-integrate

Unang maglaan ng scrollable na taas o lapad para sa host, pagkatapos ay ikabit ang sub-content sa ibinalik na `inner`. Pagkatapos ng asynchronous na pagpasok o pagtanggal ng content, o pagbabago mula sa nakatago patungong nakikita, tawagin ang `sync()` para i-update ang scrollbar. Sa pag-unmount, linisin muna ang sub-content, pagkatapos ay tawagin ang `unmount()`.

## Mga Halimbawang Pagamit

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Mga Parametro at Return Value

- `dom`: Panlabas na may fixed na taas o lapad na host node
- `axis`: Direksyon ng pag-scroll, `'v'` (berikal) o `'h'` (pahalang)
- `cls` ay ang karagdagang style class name. Para sa mga vertical list na may hindi tiyak na taas tulad ng dropdown, maaaring gamitin ang `Scroll(container, 'v', 'Fit')`, at itakda ang `max-height` sa root node ng scroll component na `.Scroll.V.Fit`. Kapag kakaunti ang content, liliit ang taas ayon sa content; kapag lumampas sa maximum limit, awtomatiko nitong maglalaan ng espasyo para sa scrollbar.
- Magbalik ng `[inner, sync, unmount]`：lugar ng nilalaman, function para muling kalkulahin ang sukat, at function para sirain
- Kapag kailangang i-monitor ang pag-scroll, pagpoposisyon, o pag-reset, gamitin ang named export na `scrollView(inner)` para makuha ang actual na scroll node.
