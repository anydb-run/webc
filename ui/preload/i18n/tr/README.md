# preload modülünü ön yükleme

`preload(loader)`, `[load, peek]` döndürür. `load()` ilk çağrıldığında yükleme başlar; aynı modül için eşzamanlı çağrılar tek bir Promise paylaşır. Hata durumunda bir sonraki çağrı yüklemeyi yeniden başlatır. `peek()`, yüklenmiş modülü eşzamanlı olarak döndürür; henüz tamamlanmamışsa `undefined` döndürür.

`onIntent(button, load)`, imleç girdiğinde, tuşa basıldığında veya klavye odağı alındığında ön yükleme yapar ve dinleyiciyi kaldıran bir fonksiyon döndürür. Yalnızca modülün ön yüklenmesi önerilir; kullanıcı tıkladıktan sonra iş verileri talep edilmeli ve bekleme ile yeniden deneme işlemleri `lazyView` veya `lazyDialog` ile gösterilmelidir.

## Parametreler ve dışa aktarımlar

- `loadCached(loader)` bir yükleme fonksiyonu döndürür. İlk çağırma ve eşzamanlı çağırma aynı Promise'i paylaşır; başarılı olduğunda önbellekteki değeri eşzamanlı olarak döndürür, başarısız olduğunda ise yeniden denenebilir. Yüklü bileşenlerin eşzamanlı olarak bağlanması gereken senaryolar için uygundur.
- `loadOnce(loader)`, yalnızca yükleme fonksiyonunu döndürür; eşzamanlı sonuç okumaya ihtiyaç duymayan düğmeler ve açılır pencereler için uygundur. Eşzamanlı çağrılar aynı Promise'i paylaşır ve hata durumunda yeniden denenebilir.
- `preload(loader)`: `loader()`, bir Promise veya beklenebilir bir modül içe aktarma sonucu döndürür. `load()`, paylaşılan yükleme Promise'ini döndürür; yükleme başarısız olursa önbellek temizlenir ve bir sonraki yeniden denemeye hazır hale getirilir. `peek()`, tamamlanmış modülü döndürür.
- `onIntent(el, load)`: `el` üzerindeki `pointerenter`, `pointerdown` ve `focus` olaylarını dinleyerek `load()` çağırır ve dinleyiciyi kaldıran bir fonksiyon döndürür. Olay tetiklendiğinde yükleme hataları dikkate alınmaz; resmi yükleme sırasında `load()` tekrar çağrılabilir ve hata yönetimi yapılabilir.
