# Cydran botwm copïo eicon un-clic (gyda chymhorthell ffwgl a hailosod awtomatig)

Ar ysgwth, dangoswch 「Copïo」. Ar ôl i'w ysgrifennu i'r clibboard, dangoswch 「Wedi ei gopïo」, os bydd y porwr yn gwrthod ysgrifennu, dangoswch 「Methu copïo」. Mae'r awgrym yn ailosod yn awtomatig ar ôl dau eiliad.

## Pwyntiau allweddol integreiddio

Pasio'r ffwythiant sy'n cael y testun i `Copy(dom, textGet)`. Er enghraifft, i gopïo cynnwys blwch mewnbwn, defnyddiwch `Copy(dom, () => input.value)`; dim ond darllen y gwerth cyfredol pan glicir. Nid oes angen ail-gysylltu pan fydd y testun yn newid. Pan fyddwch yn gadael y dudalen, galwch y ffwythiant dadgysylltu a ddychwelir.

## Enghraifft o ddefnydd

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Disgrifiad o'r paramedrau

- `dom`：nod y targed i'w hongian
- `textGet()`：swyddogaeth sy'n darllen y testun i'w gopïo yn bob clic, rhaid iddi ddychwelyd strung
- Gwerth dychwelyd: ffwythiant glanhau `unmount()`, sy'n dinistrio digwyddiadau, timer a chymwysiad iaith
