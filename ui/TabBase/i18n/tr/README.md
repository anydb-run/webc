# Görünümü özelleştirilebilir etiket navigasyonu

[Tab](https://webc.site/zh/ui/Tab) ve [TabLine](https://webc.site/zh/ui/TabLine) bu seçili durum ve klavye işlemlerini ortak kullanır. Yalnızca etiket navigasyonu gerektiğinde doğrudan kullanılabilir.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Gün'], ['week', 'Hafta']],
  'day',
  (value, keyboard) => show(value)
)
```

- Her öğe sırasıyla değer, etiket ve isteğe bağlı `render(button, label)` şeklindedir. Render geri çağırma fonksiyonu bir temizleme fonksiyonu döndürebilir.
- Sol ve sağ yön tuşları döngüsel olarak geçiş yapar; `Home` ve `End` ilk ve son öğeyi seçer. Etiket düğmeleri `.TabBtn` sınıfını kullanır ve seçili olduğunda `.A` sınıfı eklenir.
- `setVal(value, false)` ile geçiş yapıldığında dördüncü parametre olan `onChange(value, keyboard)` tetiklenmez. Beşinci parametre `onSelect(value, index, previous)` harici görünümü senkronize etmek için kullanılır; başlatma ve sessiz geçişler sırasında da çalışır. İlk çağrıda önceki öğe indeksi -1'dir.
- Etiketleri yerinde güncellemek için `setLabels(labels)` kullanılır; kaldırma işlemi sırasında `unmount()` çağrılır.

## Parametreler ve dışa aktarımlar

- `TabBase(dom, item_li, active_val, onChange, onSelect)` fonksiyonu `{ nav, setVal, setLabels, unmount }` döndürür. `item_li` içindeki her öğe `[value, label = '', render?]` şeklindedir; `render(button, label)` bir temizleme fonksiyonu döndürebilir. `active_val` mevcut değilse ilk öğe seçilir.
- `onChange(value, keyboard)` kullanıcı geçişi yaptığında tetiklenir; `keyboard` klavye ile geçiş yapıldığını belirtir. `onSelect(value, index, previous)` başlatma, kullanıcı geçişi ve sessiz geçişlerden sonra tetiklenir; başlatma sırasında önceki öğe indeksi -1'dir.
- `setVal(value, notify = true, keyboard = false)` seçili değeri günceller; `notify` false olduğunda `onChange` çağrılmaz. `setLabels(label_li)` etiket metinlerini indekse göre günceller; belirtilmeyen öğeler eski haliyle kalır.
