# Asinxron modul montajı və yenidən yükləmə yükleyicisi

Təm JS ilə işləyən asinkron sandbox montaj aləti; montaj zamanı avtomatik olaraq təm CSS ilə hazırlanmış [Load](../Load/) yüklənmə animasiyasını göstərir, dinamik `import()` əməliyyatlarında yarış şəraitində ləğvetməni, xəta tutmağı və kliklə yenidən cəhd düyməsinin render edilməsini idarə edir, sökülmə zamanı isə alt modulların həyat dövrünü avtomatik olaraq geri qaytarır.

## İstifadə nümunəsi

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Yükləmə uğursuz oldu, yenidən yükləmək üçün klikləyin'
)
```

## Parametrlər və qaytarılan dəyər

- `host`: montaj konteyneri düyünü
- `loader`: Promise qaytaran modul yükləmə funksiyası `() => import(...)`; default olaraq `(dom) => unmount` qaytarmalıdır
- `onReady`: istəmə bağlı tamamlanma geri çağırması (uğurlu montajdan və ya yenidən yükləmə düyməsinin render edilməsindən sonra işə düşür)
- `errTextGet`: istəmə bağlı səhv mətnini oxuyan funksiya `() => string`
- `unmount()` təmizləmə funksiyasını qaytarır; tamamlanmamış yükləməni ləğv edir və artıq montaj edilmiş alt görünüşü sökürlər
