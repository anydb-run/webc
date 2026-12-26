# İki tərəfli bağlama ilə lokal yaddaş və səhifə vəziyyəti

Brauzerdə düymə adını stringə bağlayın. localStorage-u oxumaq və yazmaq üçün [store](https://webc.site/zh/ui/store), eyni səhifədəki instansları sinxronlaşdırmaq üçün [rx](https://webc.site/zh/ui/rx) və sekmələr arası storage dinləməsini paylaşmaq üçün [dom](https://webc.site/zh/ui/dom) funksiyalarından yenidən istifadə edin.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` — boş olmayan bir açar adı və yeniləmə funksiyası ötürülür. İlk bağlanma zamanı `apply(value)` dərhal çağırılır. Qeyd olmadıqda və ya yaddaş əlçatan olmadıqda boş sıxlət ötürülür.
- `save(value)` string yazır və eyniadlı digər bağlamalara bildiriş göndərir, lakin başlatdıran tərəfə geri yazmır. Dublikat qiymətlər üçün bildiriş göndərilmir. Başqa vərəklərdə dəyişiklik edildikdə və ya qeydlər təmizləndikdə həzlərən (açar) yenidən oxunur.
- Fərqli sahələr fərqli açar adlarından istifadə edir. Yaddaş əlçatmaz olduqda belə, cari səhifədəki quraşdırılmış nüsxələr hələ də sinxronlaşdırıla bilər.
- `unbind()` bağlamayı ləğv edir və bu çağırışda qaytarılmış yazma funksiyasını deaktiv edir. Təkrar çağırıla bilər.
