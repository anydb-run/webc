# Sorunsuz mat cam kartlar ve listeler

Yarı saydam cam dokulu bağlantı/işlem kartları ve uyarlanabilir ızgara listeler; üzerine gelindiğinde sağ tarafta ince bir ok belirir ve aktif durum vurgusunu destekler.

## Kullanım örnekleri

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Bileşeni tek tıkla kopyala', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametreler ve dışa aktarımlar

- Varsayılan olarak `Card(dom, item_li, onPick)` fonksiyonunu dışa aktarır: kart ızgarasını bağlar, her bir öğe `[name, brief, href?]` formatındadır ve `[setList, setActive, unmount]` döndürür
- Adlandırılmış olarak `cardOne(dom, name, brief, href, onTap)` dışa aktarılır: Tek bir kartı bağlar ve `unmount()` döndürür.
