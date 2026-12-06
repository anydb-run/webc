# Səlis mat şüşə kartları və siyahılar

Yarımsəlis şüşə teksturalı keçid/əməliyyat kartları və uyğunlaşan qəfəs siyahıları; siçan üzərinə gətirildikdə sağ tərəfdə nazik ox görünür və aktiv vəziyyətdə vurğulama dəstəklənir.

## İstifadə nümunəsi

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Komponenti bir kliklə kopyala', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrlər və ixraclar

- Varsayılan olaraq `Card(dom, item_li, onPick)` ixrac olunur: kart qəfəsini yerləşdirir, hər bir element `[name, brief, href?]` formatındadır, `[setList, unmount, setActive]` qaytarır.
- Adlandırılmış ixrac `cardOne(dom, name, brief, href, onTap)`: tək kartı yerləşdirir və `unmount()` qaytarır.
