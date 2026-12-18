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

// Üsul 2: $i18n ilə əməkdaşlıq edərək ən son yükləmə funksiyasını aktiv şəkildə itələmək (panelin açıq olduğu müddətdə dərhal tətbiq olunur)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametrlər və ixrac

- Varsayılan ixrac `Search(dom, source, pop_dom, onPick)`: axtarış düyməsini və qlobal qısayolları bağlayır, `[setList, unmount]` qaytarır; `setList(nextSource)` həmçinin yükləmə funksiyasını qəbul edir
- Adlandırılmış ixrac `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: axtarış panelini birbaşa açır və bağlama funksiyasını qaytarır
- `source(lang)`: `[name, brief, href?]` siyahısını və ya Promise qaytarən yükləmə funksiyasıdır; dil dəyişdirildikdə avtomatik yenidən çağırılır
