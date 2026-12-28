# Aynı konteyner içinde ileri ve geri gitme

Her yeni sayfa açıldığında önce önceki sayfanın düğümleri ve dinleyicileri temizlenir. Geri dönüşte sayfa, belirtilen fonksiyon çağrılarak yeniden oluşturulur; şifre, doğrulama kodu gibi form içerikleri önbelleğe alınmaz.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Ayrıntı' : 'Liste', 'Listeye dön')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Ayrıntıları görüntüle')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` yeni sayfayı bağlar ve `[header, un_li]` döndürür. Bu sayfanın temizleme fonksiyonunu `un_li` içine ekleyin.
- Başlık gerektiğinde `header()` bir kez çağrılır. Metinleri güncellemek için `init(title, backLabel)` kullanın veya etiket çubuğunu `head` içine yerleştirin. Geri dönüş işlemini değiştirmek için `setBack(fn)` çağırın; `undefined` geçirerek geri dönüş düğmesini gizleyin.
- `nav.back()`, geri dönüş düğmesine tıklamakla aynı işlevi görür. Konteynerden ayrılırken `nav.unmount()` çağırın.
