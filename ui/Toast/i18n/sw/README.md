# Ukanda mwepesi wa ujumbe uliopangwa (unawezesha hali za kawaida na za hitilafu)

Ongeza upau wa ujumbe juu kulia kwenye skrini, uweze kufungwa kwa mikono au utoe yenyewe.

## Mambo muhimu ya ujumuishaji

Maandishi moja hutumia `toast(msg)` au `toastErr(msg)`. Unapohitaji vitendo vilivyopachikwa ndani, tumia `toastRender(render)`; `render(body, close)` inaweza kurudisha kitendakazi cha kusafisha. Kwa arifa endelevu, weka muda wa kumalizika kuwa 0, na uhifadhi kitendakazi cha kufunga kinachorudishwa, kisha ukiite mwishoni mwa kazi.

## Mfano wa matumizi

```js
toast('Mabadiliko yamehifadhiwa', 3)
toastRender((body, close) => {
  body.textContent = 'Maudhui ya kibinafsi'
  close()
})
toastErr('Ombi la mtandao limekushindwa')
```

## Vigezo na uaguzi

- `toast(msg, timeout_s = 5, dom = null)`：Huonyesha ripoti ya maandishi ya kawaida na kurudisha kazi ya kufunga `close()`; ikiwa `timeout_s = 0`, haisifungi kiotomatiki
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` huandaa maudhui ya kibinafsi na kurudisha kazi ya kusafisha
- `toastErr(msg, timeout_s = 5, dom = null)`：Inatumia utekelezaji wa msingi wa pamoja, na kuonyesha ripoti ya maandishi ya hitilafu yenye mwonekano nyekundu
- Uaguzi wa chaguo-msingi ni sawa na `toast`
