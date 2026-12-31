# Çoklu hesap yönetimi eklentisi

[Auth](../Auth/) için bağımsız bir hesap listesi ve geçiş eklentisidir; kayıt yapılmadığında [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) ve [Scroll](../Scroll/) yüklenmez.

## Kullanım

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- İsteğe bağlı `renderAvatar(dom, avatar)` parametresi ile avatar render işlemini özelleştirebilirsiniz; belirtilmediğinde varsayılan olarak [Avatar](../Avatar/) kullanılır.
- Listede oturumu kapatılmış hesapların yeniden oturum açma eylemi, o anda kayıtlı olan kanallar ve üçüncü taraf eklentiler tarafından dinamik olarak belirlenir.
- Bu eklenti kaydedilmemişse, `Auth` doğrudan oturum açma formuna geçer; hesap listesi ve listeye dön butonu gösterilmez.
