# Stakað létt skilaboðastika (styður venjulegt og villuástand)

Í efra hægra horni skjásins birtast tilkynningabönd, stökluð ofan á hvert annað, sem hægt er að loka handvirkt eða sem hverfa sjálfkrafa.

## Aðgangsatriði

Einn texti notar `toast(msg)` eða `toastErr(msg)`. Þegar þörf er á innfelldri aðgerð skal nota `toastRender(render)`; `render(body, close)` getur skilað hreinsifalli. Fyrir stöðugar tilkynningar skal setja tímamörkin á 0 og geyma skilgreinda lokunarfallið sem skilað er, og kalla á það þegar verkinu lýkur.

## Dæmi um notkun

```js
toast('Breytingar vistuðar', 3)
toastRender((body, close) => {
  body.textContent = 'Sérsniðinn texti'
  close()
})
toastErr('Netfyrirspurn mistókst')
```

## Stiklar og útflutningar

- `toast(msg, timeout_s = 5, dom = null)`: Sýnir tilkynningu með einföldum texta og skilar loka-falli `close()`, ef `timeout_s = 0` lokast hún ekki sjálfkrafa
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` býr til sérsniðinn innihald og skilar hreinsunarfalli
- `toastErr(msg, timeout_s = 5, dom = null)`: Notar sama grunnútfærslu og sýnir tilkynningu með rauðum villutexta
- Sjálfgefinn útflutningur er sá sami og `toast`
