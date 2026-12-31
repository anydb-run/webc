# Çoklu dil geçiş düğmesi ve sanal kaydırma seçim açılır penceresi

`@i18n.site/lang` dil listesini entegre eder, `Box` ve `Scroll` ile birlikte yenileme gerektirmeyen dil değiştirme deneyimi sunar.

Düğmeye tıklandıktan sonra önce `Load` penceresi açılır, ardından dil listesi ve kaydırma bileşeni yüklenir. Bekleme sırasında pencere kapatılabilir; yükleme başarısız olursa açılır pencere içinde yeniden denenebilir.

## Entegrasyon noktaları

Özel uygulama giriş noktaları önce `ui/$i18n/_.js` dosyasından `init(lang_li, from_lang, initial)` fonksiyonunu içe aktarıp çağırmakla başlar. `I18n(dom)` varsayılan olarak çalışma zamanı dil listesini kullanır. `code_li` belirtilerek kapsam sınırlandırılabilir. Bir dil seçildiğinde bileşen önce `setLang(code)` fonksiyonunu çağırır, ardından isteğe bağlı `onPick(code)` fonksiyonunu yürütür; adresi güncellemek için uygundur.

## Kullanım örneği

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Arayüz Açıklaması

- Varsayılan dışa aktarım `I18n(dom, code_li, pop_dom, onPick)`: dil simgesi düğmesini bağlar ve `unmount()` döndürür
- Adlandırılmış dışa aktarım `i18nOpen(pop_dom, code_li, onPick, onClose)`, dil seçimi penceresini doğrudan açar ve kapatma fonksiyonunu döndürür. Örneğin `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
