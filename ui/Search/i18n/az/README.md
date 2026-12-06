# Ümumi əmrlər paneli axtarış komponenti

Dairəvi mat şüşəli axtarış düyməsi açılır filtrləmə paneli ilə birləşir; `/` və `Cmd+K` qısa yollarını, klaviatura ilə yuxarı-aşağı seçimini və mobil cihazlarda proqram klaviaturasına uyğunlaşan tərtibatı dəstəkləyir.

## İstifadə nümunəsi

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Bir kliklə komponenti kopyala', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametrlər və ixrac

- Standart ixrac `Search(dom, listGet, pop_dom, onPick)`: axtarış düyməsini və ümumi qısa yolları quraşdırır, `unmount()` qaytarır
- Adlandırılmış ixrac `searchOpen(pop_dom, listGet, onPick, onClose)`: axtarış panelini birbaşa açır və bağlama funksiyasını qaytarır
- `listGet`: massivlərdən və ya `[name, brief, href?]` siyahısını qaytaran sinxron/asinxron funksiyaları dəstəkləyir
