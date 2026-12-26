# Orijinal satırda düzenleyin ve kaydedin

Sol tarafta alan adı ve mevcut değer gösterilir; boş değerlerde yalnızca alan adı görüntülenir. Kurşun kalem simgesine tıklayarak formu açın, Enter'a basarak kaydedin veya Esc'ye basarak iptal edin. Alan doğrulaması [Input](https://webc.site/zh/ui/Input) tarafından yönetilir. Gönderim reddedildiğinde veya istekte bir hata oluştuğunda, işlem düğmelerinin üzerinde bir uyarı gösterilir ve taslak yeniden deneme için korunur.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Şehir')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Bulunduğunuz şehir', 'Lütfen şehir adını girin')
```

- `EditRow(dom, value, editor, onSaved?, render?)` mevcut dizeyi ve düzenleyiciyi alır. Varsayılan olarak metin olarak görüntülenir; `render(dom, value)` aracılığıyla avatar gibi içerikler de görüntülenebilir ve isteğe bağlı bir temizleme işlevi döndürülebilir.
- `editor(form, value)` `[ilk girdi alanı, submit, unmount]` döndürür. Gönderim sırasında `submit()` çağrılır; başarılı olursa yeni görüntüleme dizesi, reddedilirse `null` döndürülür, hata durumunda ise doğrudan istisna fırlatılır. Asenkron gönderim desteklenir; başarısızlık durumunda girdiler korunur.
- `init(title, invalid?, action?)` alan adını, reddetme uyarısını ve simge ipucunu güncellerken düzenleme devam eden içeriği korur. Harici bir düğme de `start(button)` çağırarak düzenlemeyi başlatabilir.
- Başarıdan sonra `onSaved(value)` çağrılır. `unmount()` çağrıldığında form ve görüntüleme içeriği temizlenir; ancak gönderilmiş olan kayıtlar yine de çağırana bildirilir.

## Görüntüleme satırını ve formu ayrı olarak kullanma

- `editLine(dom, onEdit, pos?)` bir görüntüleme satırı döndürür. `init(title, value, action)` çağrılarak metinler güncellenebilir. Sol taraftaki `leading` alana bir avatar bağlanabilir, `current` ise mevcut değeri gösterir. Kurşun kalem simgesi, işlem ipuçlarını göstermek için [Pop](https://webc.site/zh/ui/Pop) kullanır ve varsayılan olarak sol tarafta konumlanır. Kurşun kalem simgesine tıklandığında `onEdit` çağrılır, sayfadan ayrıldığında ise `unmount()` çağrılır.
- `editForm(dom, editor, value, onSaved, onCancel)` belirtilen kapsayıcıya bir form yerleştirir ve `[init, unmount]` döndürür. `init(invalid)` çağrılarak reddetme uyarısı ayarlanabilir. Düzenleyici, üçüncü parametre olarak kaydetme düğmesini alabilir ve içerik hazır olmadan önce `disabled` durumu ayarlanabilir.
- Yalnızca tek bir kısa metin satırını değiştirecekseniz doğrudan [InlineEdit](https://webc.site/zh/ui/InlineEdit) kullanılabilir.
