# Ümumi əmrlər paneli axtarış komponenti

Dairəvi mat şüşəli axtarış düyməsi açılır filtrləmə paneli ilə birlikdə işləyir; `/` və `Cmd+K` klaviatura qısayollarını dəstəkləyir, dil dəyişdirilərkən axtarış məlumat mənbəsini səhifəni yeniləmədən avtomatik yeniləyir, klaviatura ilə yuxarı-aşağı seçim və mobil cihazlarda proqram klaviaturasına uyğunlaşan üslubu təmin edir。

## İstifadə nümunəsi

```js
// Birinci üsul: (lang) => siyahı yükləyicisini ötürün; dil dəyişdirilərkən məlumatlar səhifəni yeniləmədən avtomatik yenilənir
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// İkinci üsul: $i18n ilə birlikdə ən son siyahını aktiv şəkildə göndərin (panel açıq olduğu müddətdə dərhal tətbiq olunur)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametrlər və ixrac

- Varsayılan olaraq `Search(dom, source, pop_dom, onPick)` ixrac olunur: axtarış düyməsini və qlobal klaviatura qısayollarını bağlayır, `[setList, unmount]` qaytarır
- Adlandırılmış ixrac `searchOpen(pop_dom, source, onPick, onClose)`: axtarış panelini birbaşa açır və bağlama funksiyasını qaytarır
- `source`: `[name, brief, href?]` siyahı massivini və ya `(lang) => list | Promise<list>` dinamik yükləmə funksiyasını dəstəkləyir
