# Bariau neges ysgafn sticio (yn cefnogi cyflyrau arferol a gwall)

Arddangos bariau neges yn ystafell uwch dde'r sgrin, wedi'u stacio, y gellir eu cau â llaw neu a ymddiflannant yn awtomatig.

## Enghraifft ddefnydd

```js
toast('Newidiadau wedi eu cadw', 3)
toastRender((body, close) => {
  body.textContent = 'Cynnwys addasideg'
  close()
})
toastErr('Methiant cais rhwydwaith')
```

## Paramedrau ac allforio

- `toast(msg, timeout_s = 5, dom = null)`：Dangos bar hysbysiad testun pur ac yn dychwelyd y ffwythiant gau `close()`; pan fo `timeout_s = 0`, ni chaiff ei gau'n awtomatig
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` addasu'r cynnwys ac yn dychwelyd ffwythiant clirio
- `toastErr(msg, timeout_s = 5, dom = null)`：Mae'n rhannu'r un weithrediad sylfaenol i ddangos bar hysbysiad testun mewn arddull gamgyrchioni coch
- Allfori rhagosodedig yr un fath â `toast`
