# Component newid tabiau (yn cefnogi corneli concawr di-dor a pharhad)

Cydrann bar tagiau amlbwrw, sy'n cefnogi newid llywio pur, ychwanegu tagiau addasiedig a golwg tabiau cornel concawus di-ddarniad gyda phaneli cynnwys.

Pan fo angen bar labelau â llinellau islaw byrion yn unig, defnyddiwch [TabLine](https://webc.site/zh/ui/TabLine). Mae'r ddau yn rhannu'r un statws dewis a gweithrediadau bysellfwrdd. Mae'r bysellau saeth chwith a dde yn cylchu, ac mae `Home` a `End` yn symud i'r dechrau a'r diwedd.

## Pwyntiau allweddol integreiddio

Rhaid i bob eitem ddarparu gwerth a label o leiaf. Pan fo angen cynnwys addasiedig, pasiwch `renderPanel(panel)` a `labelRender(button)` hefyd. Mae `setVal(value)` yn ysgogi `onChange(value)` yn ddiofyn pan fydd'r gwerth yn newid; i gydamseru'r rhyngwyneb yn unig, defnyddiwch `setVal(value, false)`. Galwch `unmount()` wrth ddadosod.

## Enghraifft o ddefnydd

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Paramedrau a gwerthoedd dychwelyd

- `dom`：cysylltu nod host
- `item_li`: trefn cyfluniad tagiau `[[val, label, renderPanel?, labelRender?], ...]`, mae `label` yn bendant yn ddynodiad testun, ac mae `labelRender(btn)` yn cael ei ddefnyddio i osod cynnwys addasiedig o fewn y botwm
- `active_val`：Gwerth yr eitem a ddewisir yn ddiofyn
- `onChange(val)`: galwad ôl i pan newid y ddewis
- `store_key`：enw allwedd `localStorage` parhaus (dewisol)
- Mae'r chweched paramedr `lazy` yn `false` yn ddiofyn. Ar ôl pasio `true`, dim ond pan fydd pob panel yn cael ei ddewis am y tro cyntaf y bydd `renderPanel` yn cael ei weithredu; bydd y cynnwys a deipiwyd yn cael ei gadw pan fyddwch yn symud i ffwrdd ac yn dychwelyd. Pan fo angen llwytho'n anghydamserol, gall galwad yn ôl y panel ddychwelyd ffwythiant glanhau [lazyMount](../lazyMount/) yn uniongyrchol.
- Dychwela `[setVal, setLabels, unmount]`: ffwythiant newid gweithredol, ffwythiant `setLabels([label, ...])` i ddiweddaru testun y tagiau yn ôl eu safle, a ffwythiant clirio
