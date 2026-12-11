# Ukanda mwepesi wa ujumbe uliopangwa (unawezesha hali za kawaida na za hitilafu)

Ongeza upau wa ujumbe juu kulia kwenye skrini, uweze kufungwa kwa mikono au utoe yenyewe.

## Mfano wa matumizi

```js
toast('Mabadiliko yamehifadhiwa', 3)
toastErr('Ombi la mtandao limekushindwa')
```

## Vigezo na uaguzi

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：Huonyesha ukanda wa ujumbe na kurudisha utendaji wa `close()`; wakati `timeout_s = 0`, hakufungwi kiotomatiki
- `toastErr(msg_or_render, timeout_s = 5, dom)`：Huonyesha ukanda wa ujumbe wa mtindo wa hitilafu rangi nyekundu
- Uaguzi wa chaguo-msingi ni sawa na `toast`
