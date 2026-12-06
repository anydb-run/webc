# Sorunsuz mat cam kartlar ve listeler

Yarı saydam cam dokulu bağlantı/işlem kartları ve uyarlanabilir ızgara listeler; üzerine gelindiğinde sağ tarafta ince bir ok belirir ve aktif durum vurgusunu destekler.

## Kullanım örnekleri

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Bileşeni tek tıkla kopyala', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametreler ve dışa aktarımlar

- Varsayılan olarak `Card(dom, item_li, onPick)` dışa aktarılır: Kart ızgarasını bağlar; her öğe `[name, brief, href?]` şeklindedir ve `[setList, unmount, setActive]` döndürür.
- Adlandırılmış olarak `cardOne(dom, name, brief, href, onTap)` dışa aktarılır: Tek bir kartı bağlar ve `unmount()` döndürür.
