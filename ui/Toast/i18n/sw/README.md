# Ukanda mwepesi wa ujumbe uliopangwa (unawezesha hali za kawaida na za hitilafu)

Ongeza upau wa ujumbe juu kulia kwenye skrini, uweze kufungwa kwa mikono au utoe yenyewe.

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
