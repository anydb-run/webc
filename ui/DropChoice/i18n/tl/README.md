# Isang-pili na dropdown menu na may arrow

Patakbuhin ang `webc add DropChoice`. Angkop ito para sa pagpapalit ng isang mode sa tabi ng isang nakapirming pamagat. Ang kasalukuyang item ay gumagamit ng asul na teksto at SVG arrow sa kaliwa; kapag muling binuksan, ang focus ay mapupunta sa kasalukuyang item.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Pag-log in gamit ang telepono', ['Pag-log in gamit ang password', 'Pag-log in gamit ang SMS'], 0)
```

- Ang `DropChoice(dom, pick_li, cls?)` ay tumatanggap nang sunod-sunod ng mga callback para sa mga opsyon; ang default na estilo ng trigger button ay `BtnIco`.
- Ang `init(title, label_li, index?)` ay nagtatakda ng pangalan para sa screen reader, teksto ng mga opsyon, at nagsisimulang index mula sa zero para sa napiling item. Sa unang pagkakataon, awtomatikong napipili ang unang opsyon. Kapag nagpalit ng wika, maaaring iwasan ang index para mapanatili ang napiling opsyon.
- Pagkatapos pumili, isinasara ang menu at tinatawag ang kaukulang callback. Gamitin ang pataas at pababang arrow key para ilipat ang focus; pindutin ang Esc para kanselahin. Tinatanggal ng `unmount()` ang button, panel, at mga listener.
- Para sa isang beses na operasyon, gamitin ang [DropMenu](https://webc.site/zh/ui/DropMenu); para sa icon grid, gamitin ang [DropGrid](https://webc.site/zh/ui/DropGrid).
