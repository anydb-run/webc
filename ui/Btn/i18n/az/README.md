# Maye şüşənin vahid düymə sistemi

`Lg` dizayn tokenləri əsasında vahid standartlara uyğun adi düymələr, əsas əməliyyat düymələri, xəbərdarlıq düymələri, dairəvi alət düymələri və sətir daxilində ikon düymələri təqdim olunur.

## Birləşdirmənin əsas məqamları

Komponentin giriş nöqtəsində `./ui/Btn/_.js` faylını idxal edin. Düymə hadisələri çağırıcı tərəfindən bağlanır. Sorğu göndərildikdə `button.disabled = true` təyin edin, başa çatdıqdan sonra isə biznes vəziyyətinə uyğun olaraq əvvəlki hala qaytarın. Təsdiq kodunun geri sayımı hələ davam edərkən düymə deaktiv vəziyyətdə saxlanılmalıdır. İkonalı düymələr üçün oxunaqlı etiket təmin edilməlidir.

## İstifadə nümunələri

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Üslub siniflərinin izahı

- `.Btn`: adi şüşə kapsul düyməsidir; `.Main` (əsas mavi), `.Err` (xəbərdarlıq qırmızısı) və `.Pill` (yuvarlaqlaşdırılmış maye şüşə həbciyi) modifikatorlarını dəstəkləyir
- `.Btn.Add` mətnin önündə mətnin rənginə uyğun olaraq dəyişən artı işarəsi göstərir; imleç üzərinə gətirildikdə və basıldıqda görünərliyi qalır. `.Main` və `.LgBtn` ilə birləşdirilə bilər.
- `.Btn.Multiline`: Uzun mətn avtomatik olaraq yeni sətirə keçir, düymə isə məzmunun hündürlüyünə uyğun olaraq uzanır; dar ekranlarda yan-yana yerləşdirilmiş əməliyyatlar üçün uyğundur.
- `.BtnC`: `44x44px` ölçülü dairəvi üzən alət düyməsidir; `.Sm` (`28x28px` kompakt kiçik dairəvi düymə) variantını dəstəkləyir, daxilində `.Ico` ikon yer tutucusu var
- `.BtnP`：`.BtnC` ilə eyni şüşə kapsul bazasına malik mətnli pillə düymələri (`44px` hündürlük, eni avtomatik uyğunlaşır), `.A` cari elementi ifadə edir (içəriyə çökən kölgə)
- `.BtnIco`: `32x32px` ölçülü sətir daxilində ikon düyməsidir (avtomatik sıxılmaya qarşı qorunur)
