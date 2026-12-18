# Səlis mat şüşə kartları və siyahılar

Yarımsəlis şüşə teksturalı keçid/əməliyyat kartları və uyğunlaşan qəfəs siyahıları; siçan üzərinə gətirildikdə sağ tərəfdə nazik ox görünür və aktiv vəziyyətdə vurğulama dəstəklənir.

## İstifadə nümunəsi

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Komponenti bir kliklə kopyala', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrlər və ixraclar

- `Card(dom, item_li, onPick)` funksiyasını standart olaraq ixrac edir: kart şəbəkəsini yerləşdirir, hər bir element `[name, brief, href?]` formatındadır və `[setList, setActive, unmount]` qaytarır
- Adlandırılmış ixrac `cardOne(dom, name, brief, href, onTap)`: tək kartı yerləşdirir və `unmount()` qaytarır.
