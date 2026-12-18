# Ortalanmış gravür efektiyle gradyan başlık

Sayfanın üst kısmında ortalanmış büyük başlık ve alt başlık kombinasyonu; `background-clip: text` ve Crisp iç gölge ile net bir gravür dokusu sağlanır.

## Kullanım Örneği

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimal çapraz platform bileşen kütüphanesi')
```

## Parametreler ve Dönüş Değeri

- `dom`: Ana düğümü bağlar
- `title`: Ana başlık metni
- `brief`: Alt başlık metni
- `[setTitle, setBrief, unmount]` döndürür: Başlık güncelleme, özet güncelleme ve kaldırma temizleme işlevleri
