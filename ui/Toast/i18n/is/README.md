# Stakað létt skilaboðastika (styður venjulegt og villuástand)

Í efra hægra horni skjásins birtast tilkynningabönd, stökluð ofan á hvert annað, sem hægt er að loka handvirkt eða sem hverfa sjálfkrafa.

## Dæmi um notkun

```js
toast('Breytingar vistuðar', 3)
toastErr('Netfyrirspurn mistókst')
```

## Stiklar og útflutningar

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Sýnir skilaboðastikuna og skilar `close()`-fallinu til að loka henni; þegar `timeout_s = 0` lokast hún ekki sjálfkrafa
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Sýnir skilaboðastiku með rauðu villuútliti
- Sjálfgefinn útflutningur er sá sami og `toast`
