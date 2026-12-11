# Pennawd graddiant argraffu canolbwyntiedig

Ar gyfer cyfuniad o deitl fawr a theitl isafael canolbwyntiedig ar ben y dudalen, drwy `background-clip: text` a chysgod mewnol crwp i greu teimlad argraffu pentwr glir.

## Enghraifft o ddefnydd

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Llyfrgell gydrannau traws-lwyfan minimol')
```

## Paramedrau a gwerthoedd dychwelyd

- `dom`: nod host i'w fwrw
- `title`: testun y prif deitl
- `brief`: testun y teitl isafael
- Dychwela `[setTitle, setBrief, unmount]`: ffwythiannau i ddiweddaru'r teitl, i ddiweddaru'r teitl isafael, ac i lanhau wrth ddad-fwrw
