# Menu ng mga operasyong drop-down

Ililipat ang mga operasyon gamit ang triangular na button. Lumalabas ang menu sa pinakamataas na layer ng browser at maaaring ilagay sa loob ng popup o scrollable list. Awtomatikong nagsasara ito kapag nag-click sa labas ng menu o sa scrollable list.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Higit pang operasyon', ['Palitan ang pangalan', 'Gumawa ng kopya'])
```

- Ang `DropMenu` ay angkop para sa mga operasyong teksto. Ang icon at teksto ng single item ay nakapagitna. Para sa multi-item na menu, ang lapad ay batay sa pinakamahabang linya, at ang teksto ay naka-align sa kaliwa.
- Ang bawat item sa menu ay `[callback, icon-style-class-name?]`. Kapag may naipasang class name, maaaring gamitin ang `.class-name > .Ico` para itakda ang icon.
- Ang ikatlong parameter ay ang style class name ng trigger button. Sa default, gumagamit ang `DropMenu` ng `BtnIco`.
- Sa loob ng `$i18n` callback, tawagin ang `init(pangalan-ng-menu, listahan-ng-teksto-ng-menu-item)` para magpalit ng wika. Parehong ginagamit ng button at menu ang iisang accessibility name, at hindi nagpapakita ng tooltip kapag naka-hover.
- Pindutin ang arrow key pataas o pababa para buksan ang menu o ilipat ang focus; pindutin ang Enter para isagawa ang operasyon, at pindutin ang Esc para isara ito at bumalik sa trigger button.
- Tawagin ang `unmount()` para alisin ang component at mga listener.

## Mga pangunahing punto sa pag-integrate

Ibigay muna ang click callback para sa bawat item, pagkatapos gamitin ang `init(trigger, label_li)` para itakda ang mga pangalan ng button at menu item sa parehong pagkakasunod-sunod. Kung wika lang ang papalitan, i-reset lang ang mga label. Kapag ina-unmount, tawagin ang `unmount()`.

## Mga parameter at export

- Ang default export ay `DropMenu(dom, item_li, cls = 'BtnIco')`, na nagbabalik ng `[init, unmount]`. Ang bawat item ay `[pick, iconClass?]`, at ang `cls` ay ang style class name ng trigger button.
- Ang named export ay `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, na nagbabalik ng `[init, buttons, unmount]`. Idaragdag ng `panel_cls` ang class name sa panel; inaayos ng `fit(menu, width, height)` ang layout ng floating layer; at hinahawakan ng `nextRow(buttons, index, delta)` ang paggalaw gamit ang arrow key sa multi-row grid.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` tumatanggap ng node ng menu item na nalikha na, at nagbabalik ng `[init, unmount]`. Pagkatapos pumili, isasara muna ang menu, at pagkatapos ay tatawagin ang `onPick(index)`, habang pinapanatili ang orihinal na native na pag-jump ng link. Para sa mga external link menu, maaaring direktang gamitin ang [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Para sa icon panel, gamitin ang [DropGrid](https://webc.site/zh/ui/DropGrid); para sa awtomatikong pag-aayos ng mga button, gamitin ang [DropBar](https://webc.site/zh/ui/DropBar); at kung kailangang markahan ang kasalukuyang item, gamitin ang [DropChoice](https://webc.site/zh/ui/DropChoice).
