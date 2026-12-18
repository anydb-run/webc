# Maye şüşənin vahid düymə sistemi

`Lg` dizayn tokenləri əsasında vahid standartlara uyğun adi düymələr, əsas əməliyyat düymələri, xəbərdarlıq düymələri, dairəvi alət düymələri və sətir daxilində ikon düymələri təqdim olunur.

## İstifadə nümunələri

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Üslub siniflərinin izahı

- `.Btn`: adi şüşə kapsul düyməsidir; `.Main` (əsas mavi), `.Err` (xəbərdarlıq qırmızısı) və `.Pill` (yuvarlaqlaşdırılmış maye şüşə həbciyi) modifikatorlarını dəstəkləyir
- `.BtnC`: `44x44px` ölçülü dairəvi üzən alət düyməsidir; `.Sm` (`28x28px` kompakt kiçik dairəvi düymə) variantını dəstəkləyir, daxilində `.Ico` ikon yer tutucusu var
- `.BtnP`：`.BtnC` ilə eyni şüşə kapsul bazasına malik mətnli pillə düymələri (`44px` hündürlük, eni avtomatik uyğunlaşır), `.A` cari elementi ifadə edir (içəriyə çökən kölgə)
- `.BtnIco`: `32x32px` ölçülü sətir daxilində ikon düyməsidir (avtomatik sıxılmaya qarşı qorunur)
