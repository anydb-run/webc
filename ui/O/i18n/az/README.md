# Mavi halqa bölməsinin altbaşlığı

`#0071e3` mavi içi boş halqa işarəsi ilə yüngül bölmə başlığı; sağ tərəfdə əlavə idarəetmə elementləri yuvalarının yerləşdirilməsini dəstəkləyir.

## Birləşmə nöqtələri

Yalnız `O(dom, title)` ötürmək kifayətdir ki, alt bölmə başlığı yaradılsın. Sağ tərəfdə əməliyyat düymələri yerləşdirmək lazım olduqda `rightRender(extra)` təqdim edin və hadisəni bağlayan funksiyanı qaytarma dəyəri kimi başlıq komponentinə təmizləmə üçün ötürün. `setTitle(text)` ilə başlığı yeniləyərkən sağ tərəfdəki məzmun qorunur.

## İstifadə nümunəsi

```js
const [setTitle, unmount] = O(section_el, 'Komponent sənədi')
```

## Parametrlər və qaytarılan dəyərlər

- `dom`: yerləşdiriləcək ana düyün
- `title`: başlıq mətni
- `rightRender(extra)`: seçmə sağ yuva render funksiyası; təmizləmə funksiyası qaytara bilər
- Qaytarır `[setTitle, unmount]`: başlığı yeniləmə funksiyası və söndürmə zamanı təmizləmə funksiyası
