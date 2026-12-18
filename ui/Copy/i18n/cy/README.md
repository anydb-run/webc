# Cydran botwm copïo eicon un-clic (gyda chymhorthell ffwgl a hailosod awtomatig)

Rheolydd copïo eicon cydlynus sy'n dangos cyflwr trwy gymhorthell ffwgl ar gorffwys neu glicio ac yn hailosod ei hun yn awtomatig ar ôl dau eiliad.

## Enghraifft o ddefnydd

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Disgrifiad o'r paramedrau

- `dom`：nod y targed i'w hongian
- `textGet()`：swyddogaeth sy'n darllen y testun i'w gopïo yn bob clic, rhaid iddi ddychwelyd strung
- Gwerth dychwelyd: ffwythiant glanhau `unmount()`, sy'n dinistrio digwyddiadau, timer a chymwysiad iaith
