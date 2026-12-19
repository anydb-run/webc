# Ortalanmış gravür efektiyle gradyan başlık

Sayfanın üst kısmında ortalanmış büyük başlık ve alt başlık kombinasyonu; `background-clip: text` ve Crisp iç gölge ile net bir gravür dokusu sağlanır.

## Erişim Anahtar Noktaları

Bağlandıktan sonra başlık ve alt başlığı senkron olarak ayarlamak için `init(title, brief?)` fonksiyonunu çağırın. İkinci parametre atlandığında alt başlık temizlenir. Dil değiştirildiğinde mevcut düğüm korunur; sayfa yok edildiğinde `unmount()` çağrılır.

## Kullanım Örneği

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimalist platformlar arası bileşen kütüphanesi')
```

## Parametreler ve Dönüş Değeri

- `dom`: Ana düğümü bağlar
- `title`: Ana başlık metni
- `brief`: Alt başlık metni
- `[init, unmount]` döndürülür; içerik güncelleme ve bileşen kaldırma işlemleri için kullanılır
