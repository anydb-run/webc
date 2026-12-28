# Səlis mat şüşə kartları və siyahılar

Yarımsəlis şüşə teksturalı keçid/əməliyyat kartları və uyğunlaşan qəfəs siyahıları; siçan üzərinə gətirildikdə sağ tərəfdə nazik ox görünür və aktiv vəziyyətdə vurğulama dəstəklənir.

## Birləşdirmənin əsas nöqtələri

`Card(dom)` çağıraraq elementləri bağlayın; `init(item_li, index?)` ilə adi keçidləri göstərkən brauzer yönləndirməni özü həyata keçirir. `onPick(item, index)` ötürüldükdə, klik əvvəlcə seçili elementi dəyişir, sonra ilkin element və indeksi geri çağırma funksiyasına təhvil verir, naviqasiyanı isə tətbiq idarə edir. `setActive(-1)` ilə vurğulamanı silin, səhifədən çıxarkən `unmount()` çağırın.

## İstifadə nümunəsi

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Bir kliklə kopyalayan komponent', '/Copy']], 0)
```

## Parametrlər və ixraclar

- `Card(dom, onPick?)` `[init, setActive, unmount]` aralığını qaytarır. Hər bir element `[name, brief, href?]` formatındadır. `init` üçün indeks qeyd olunmadıqda, hələ də etibarlı olan seçilmiş mövqe saxlanılır.
- Adlandırılmış ixrac `cardOne(dom, name, brief, href, onTap)`: tək kartı yerləşdirir və `unmount()` qaytarır.
- `.Card > .Name` üfüqi elastik düzülüş tətbiq edir və sətirlənməyə icazə verir, bu da vəziyyət nişanlarını başlığın yanında yana-yana göstərmək üçün əlverişlidir
- `.Card.Draft`：taslak halı variantı, kəsikli xəttli əmbər rəngi incə çərçivə və açıq isti şüşə fon rəngindən istifadə edir, inkişaf rejimində yayınmamış qeydləri fərqləndirmək üçün nəzərdə tutulub
