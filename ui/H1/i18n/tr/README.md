# Ortalanmış metalik gradyan başlık

Sayfanın üst kısmında kullanılan, ortalanmış büyük başlık ve alt başlık kombinasyonu; ince metalik gradyan ve hafif yazı ağırlıklı özet düzeniyle.

## Kullanım Örneği

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimal çapraz platform bileşen kütüphanesi')
```

## Parametreler ve Dönüş Değeri

- `dom`: Ana düğümü bağlar
- `title`: Ana başlık metni
- `brief`: Alt başlık metni
- `[setTitle, setBrief, unmount]` döndürür: Başlık güncelleme, özet güncelleme ve kaldırma temizleme işlevleri
