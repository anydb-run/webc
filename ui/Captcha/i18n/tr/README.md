# Bulut Uçuşu Doğrulama Kodu

Beyaz zeminli karttaki turuncu dinamik şemayı inceleyin; aşağıdaki savaş uçağını sürükleyerek aynı desene sahip UFO'yu hedefleyin ve ateş etmek için basılı tutun. Aynı UFO'yu 300 ms boyunca kesintisiz isabet ettirdiğinizde bir birim düşer. Serbest bırakıldığında, hedeften uzaklaşıldığında veya hedef değiştirildiğinde tamamlanmamış can barı geri seker. İkinci can kaybında UFO, diğer dört UFO'dan rastgele seçilen biriyle yer değiştirir. Parlayan kenarı takip ederek orijinal deseni yeniden hedefleyin; dört birim düşürüldüğünde UFO imha edilir. Her tur 25 saniye sürer. Geri sayım çubuğu yeşilden sarıya, son 5 saniyede kırmızıya dönüp hafifçe yanıp söner. Yanlış hedefin imha edilmesi, doğrulamanın başarısız olması veya süre dolması durumunda beyaz zeminli kart "Doğrulama Başarısız" mesajını gösterir. "Yeni tur için buraya tıklayın" bağlantısına basılınca yeni soru çekilir.

- Dokunmatik ekranlarda iki parmakla aynı anda hedef alma ve ateş etme yapılabilir. Masaüstünde fare ile uçağı sürükleyin; F tuşuna veya ateş düğmesine basılı tutarak ateş edin.
- Soru alma, şema çözümleme veya gönderim bekleme süresi 8 saniyeyi aşarsa mevcut işlem iptal edilir; yeniden soru çekmek için yeniden deneme yapılmalıdır. Gönderilen işlemler otomatik olarak yeniden iletilmez.
- Odağı kaybettiğinde örneklemeyi ve çizimi durdurur. Pencere etkinleşmesini beklerken başlatma düğmesi gösterilir; odak geri alınınca otomatik olarak devam eder. Geri sayım devam eder; süre aşımı gerçekleşmişse sayfaya dönüldüğünde yine yeniden deneme sayfasında kalır.
- Turuncu ok, iki boyutlu SVG şemasını işaret eder. UFO içindeki üç boyutlu parçacık deseni rastgele bir açıdan başlayarak dikey eksende tam bir dönüş yapar ve döngüsel olarak gösterilir. Oyun [Captcha3d](../Captcha3d) ile işlenir; dil değiştirildiğinde mevcut soru, hedefleme konumu ve ilerleme korunur.

## Entegrasyon

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` `[id, hint, field]` döndürür. Soru kimliği 16 bayttır, örnek SVG Blob'tur, oyun verisi Uint8Array'dir.
- `submit(id, commands, trace, signal)` fonksiyonu `[PASS]` veya `[RETRY]` döndürür. Başarısız yanıtlar yeni soru içermez. Ağ hataları doğrudan fırlatılır.
- `commands` her 50 milisaniyede bir bayt gönderir. İz `[giriş türü, geçen ms, örnekleme noktası]` biçimindedir; her nokta, gönderimden itibaren geçen milisaniyeyi, tuvale göre yatay ve dikey koordinatları ve kesme noktası işaretini içerir. Yalnızca bu sorunun aktif olduğu sürece tüm sayfa imleç olayları kaydedilir, en fazla 63 nokta saklanır. Hareket olayı alınmazsa nokta listesi boş kalır.
- `unmount()` çağrılınca dinleyiciler, animasyonlar, örnek adresi ve tamamlanmamış istekler temizlenir. Pencere kapatılınca false, başarıyla geçilince true döndürülür.

Yerel demo, Wasm'ı Worker içinde çağırarak etkileşim deneyimi sunar. Sunucu tarafında doğrulama gerektiren durumlarda [Captcha.api](../Captcha.api) kullanın.
