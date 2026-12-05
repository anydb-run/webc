# Modallı pop-up pəncərəsi (fon örtüyü, bağlama düyməsi və Esc ilə bağlanma dəstəyi)

Mərkəzləşdirilən dumanlı şüşə effektlili modallı qat; kartın məzmununu və bağlanma geri çağırmasını fərdiləşdirməyə imkan verir.

## İstifadə nümunəsi

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Bildiriş məzmunu')
  $add(card, title)
  return () => {}
})
```

## Parametrlərin izahı

- `render(card, boxClose)`：pop-up pəncərəsinin məzmununu yerləşdirir və təmizləmə bağlamasını qaytara bilər
- `dom`：yerləşdirmə üçün hədəf konteyner; standart olaraq `$root()` istifadə olunur
- `cls`：kök `.Box` düyünündə əlavə olunan sinif adı (məsələn, geniş pəncərə üçün `Wide`)
- `onClose`：pop-up pəncərəsi bağlandıqdan sonra işə salınan bildiriş geri çağırması
- `closable`：fon örtüyü, yuxarı sağ küncdəki düymə və `Esc` ilə bağlanmanı icazə edir; standart olaraq `true`
