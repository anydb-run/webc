# Aşağı sürüşdürəndə gizlət, yuxarı sürüşdürəndə göstər

Sürüşdürmə konteynerinin istiqamətini izləyir və debayn eşiyi ilə naviqasiya panelinin və ya üzən alət panelinin gizlədilməsi/göstərilməsi vəziyyətini tetikləyir.

## İstifadə nümunəsi

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametrlər və qaytarılan dəyərlər

- `scroll_view`: sürüşdürməni izləyən konteyner elementi
- `onChange(hide)`: vəziyyət dəyişikliyi geri çağırması; aşağı sürüşdürmədə gizlətmək üçün `true`, yuxarı sürüşdürmədə göstərmək üçün `false` ötürülür
- `offset = 48`: yuxarı təhlükəsizlik eşiyi; sürüşdürmə məsafəsi bu dəyərdən çox olmadıqda həmişə görünür
- `delta = 6`: debayn addım eşiyi; kiçik titrəyişləri süzərək tez-tez yanıp-sönmənin qarşısını alır
- `unmount()` təmizləmə funksiyasını qaytarır; sürüşdürmə izləməsini bağlamaq üçün istifadə olunur
