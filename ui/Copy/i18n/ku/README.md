# Pêkhateya bişkojka kopîkirina îkonê bi yek klîkê (bi nîşana balonî û vegerandina xweber)

Dema li ser teqalî ye,「Kopî bike」tê nîşandan. Piştî nivîsandin li clipboardê,「Hat kopîkirin」tê nîşandan; dema ku gerok nivîsandinê red dike,「Kopîkirin serkevt ne」tê nîşandan. Agahdarî piştî du saniyeyan bi xweber vedigere rewşa xwe.

## Xalên girêdanê

Fonksiyona ku metnê distîne bide `Copy(dom, textGet)`. Mînak, ji bo kopîkirina naveroka qutiya têketinê `Copy(dom, () => input.value)` bikar bînin; tenê dema ku tê klîkkirin, nirxa heyî tê xwendin. Dema ku metn diguhere, ne hewce ye ji nû ve were girêdan. Dema ku ji rûpelê derdikevin, fonksiyona rakirinê ya vegerandî bi kar bînin.

## Mînakên bikaranînê

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## ravekirina parametran

- `dom`：girêdana girêkê ya armancê
- `textGet()`：fonksiyona ku di her klîkekê de nivîsa ku dê were kopîkirin dixwîne, divê strîngek vegerîne
- Nirxa vegerandî: `unmount()` fonksiyona paqijkirinê, ku bûyer, demjimêr û aboneya zimanê tune dike
