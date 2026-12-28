# Modallı pop-up pəncərəsi (fon örtüyü, bağlama düyməsi və Esc ilə bağlanma dəstəyi)

Pop-up pəncərə ekranda ortada göstərilir və kartın məzmununu fərdiləşdirmək mümkündür. Kartın altındakı dairəvi bağlama düyməsinə və ya örtüyə klikləməklə pəncərəni bağlamaq olar. Bir neçə pop-up pəncərə üst-üstə düşdükdə `Esc` düyməsi yalnız ən yuxarıdakını bağlayır.

## Yerləşdirilmiş kart

`boxCard(cls?)` funksiyasını çağıraraq pop-up pəncərə ilə eyni görünüşə malik kart yaradın. Kartı `$add(dom, card)` vasitəsilə səhifəyə daxil edin, məzmunu isə onu çağıran tərəf əlavə edir. Yerləşdirilmiş kartlarda örtük, bağlama düyməsi və klaviatura izləməsi yoxdur; onlar formaların əvvəlcədən baxışı üçün uyğundur.

## Əvvəlcədən bağlanmış pop-up pəncərələr

- [Confirm](https://webc.site/zh/ui/Confirm) — `await Confirm(标题, 说明)` vasitəsilə istifadəçinin təsdiqini gözləyin.
- [BoxMd](https://webc.site/zh/ui/BoxMd) — `await BoxMd(url)` vasitəsilə Markdown sənədini göstərin.
- [Auth](https://webc.site/zh/ui/Auth) — hesab idarəetməsini ilkinləşdirin və ehtiyaca uyğun giriş üsullarını qeydiyyatdan keçirdikdən sonra birbaşa `await authOpen()` funksiyasını çağırın.
- [Captcha](https://webc.site/zh/ui/Captcha) — `const [, open] = init(load, submit)` istifadə edin, sonra `await open()` funksiyasını çağırın.
- [I18n](https://webc.site/zh/ui/I18n) və [Search](https://webc.site/zh/ui/Search) — müvafiq olaraq `i18nOpen` və `searchOpen` funksiyalarını təqdim edir; çağırıldıqdan sonra əl ilə bağlama funksiyasını qaytarır.

## İstifadəçinin hərəkətini gözləmək

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Təsdiqlə'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` funksiyası `done()` çağırıldıqda əməliyyatın uğurla tamamlandığını bildirir və `true` qaytarır. Örtük, bağlama düyməsi, Esc düyməsi və ya dayandırma siqnalı isə `false` qaytarır. Bağlanarkən əvvəlcə məzmun sökülür, əvvəlki fokus bərpa edilir və yalnız bundan sonra gözləmə başa çatır.

## Pop-up pəncərələri və nəticələri idarə etmək

- `boxDialog(render, cls, dom?)` funksiyası `[result, close]` qaytarır. `done(value)` çağırıldıqda əməliyyat tamamlanır və biznes nəticəsi qaytarılır; `close()` çağırıldıqda isə `await result` ifadəsi `false` nəticəsini qaytarır.
- `boxScope(dialog)` funksiyası `[open, dismiss]` qaytarır. `await open(...args)` nəticəni gözləyir. Aidiyyəti səhifə söküldükdə `dismiss()` funksiyası yalnız həmin səhifədə açılmış pop-up pəncərəni bağlayır, artıq göndərilmiş biznes əməliyyatları isə icra olunmağa davam edir.

## Bağlanmanı özünüz idarə etmək

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Bildiriş məzmunu')
  $add(card, title)
  return () => {}
})
```

## Parametrlərin izahı

- Standart olaraq ixrac olunan `Box(render, dom?, cls?, onClose?, closable?)` funksiyası əl ilə bağlama funksiyası olan `close()`-u qaytarır.
- `render(card, boxClose)`：pop-up pəncərəsinin məzmununu yerləşdirir və təmizləmə bağlamasını qaytara bilər
- `dom`：yerləşdirmə üçün hədəf konteyner; standart olaraq `$root()` istifadə olunur
- `cls`：kök `.Box` düyünündə əlavə olunan sinif adı (məsələn, geniş pəncərə üçün `Wide`)
- `onClose`：pop-up pəncərəsi bağlandıqdan sonra işə salınan bildiriş geri çağırması
- `closable`: örtük, bağlama düyməsi və `Esc` vasitəsilə bağlanmağa icazə verilib-verilmədiyini göstərir, standart dəyər `true`-dir.
