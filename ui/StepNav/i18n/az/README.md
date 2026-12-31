# Eyni konteyner daxilində irəliləmək və geri qayıtmaq

Hər dəfə növbəti səhifə açıldıqda əvvəlki səhifənin düyünləri və dinamikaları əvvəlcə təmizlənir. Geri qayıdanda səhifəni yenidən yaratmaq üçün göstərilən funksiya çağırılır; parol, təsdiq kodu və digər forma məzmunu keşlənmir.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Təfərrüat' : 'Siyahı', 'Siyahıya qayıt')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Təfərrüata bax')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` yeni səhifəni yerləşdirir və `[header, un_li]` qaytarır. Cari səhifənin təmizləmə funksiyası `un_li` siyahısına əlavə olunur.
- Başlıq tələb olunduqda `header()` bir dəfə çağırılmalıdır. Mətni yeniləmək üçün `init(title, backLabel)` istifadə edin və ya nişan panelini `head` yerləşdirin. Geri qayıtma əməliyyatını dəyişmək üçün `setBack(fn)` çağırın; `undefined` ötürüldükdə geri düyməsi gizlədilir.
- `nav.back()` geri düyməsinə klikləməklə eyni işi görür. Konteynerdən çıxarkən `nav.unmount()` çağırın.
