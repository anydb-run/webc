# Kullanıcı onayını aldıktan sonra işlemi gerçekleştirin

Yenileme jetonu, kayıt silme gibi tekrar onay gerektiren işlemler için uygundur. Onayla düğmesine tıklamak `true` döndürür; iptal, Esc tuşuna basma, perdeye tıklama veya alttaki kapatma düğmesine tıklama `false` döndürür. Açılır pencere kapatılıp odağın orijinal konuma iade edilmesinden sonra, çağıran taraf isteği başlatıp başlatmayacağına karar verir.

```js
if (await Confirm('Jeton yenilensin mi?')) await refresh()
```

## Düğmeleri işleme göre adlandırın

```js
const accepted = await Confirm(
  'Jeton silinsin mi?',
  'Silindikten sonra geri alınamaz; ilişkili uygulamalar erişim yetkisini kaybeder.',
  'Jetonu sil',
  'Korun'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` bir `Promise<boolean>` döndürür. Başlık zorunludur; açıklama varsayılan olarak gizlidir ve düğmeler varsayılan olarak "Onayla" ve "İptal" olarak görüntülenir.
- Tüm metinler düz metin olarak görüntülenir. Açıldığında odak İptal düğmesindedir; Tab tuşuyla düğmeler arasında geçiş yapılır, Enter veya Boşluk tuşuyla mevcut işlem gerçekleştirilir.
- Her çağrı bağımsız olarak bekletilir. Üst üste açıldığında Esc yalnızca en üst katmanı iptal eder.

## Metinleri güncelleme ve önceden kapatma

```js
const [result, init, close] = confirmOpen('Jeton silinsin mi?')
init('Jeton silinsin mi?', 'Silindikten sonra geri alınamaz.', 'Sil', 'Korun')
```

- Sayfanın `$i18n` geri çağrımında `init(title, detail?, accept?, cancel?)` çağrılarak metinler yerinde güncellenir ve odak korunur. Varsayılan düğme metinleri dile göre güncellenir.
- Sayfa kaldırıldığında `close()` çağrılır; bu yalnızca mevcut onayı iptal eder, tekrarlanan çağrıların bir etkisi yoktur. `await result` tarafından döndürülen değer `await Confirm(...)` ile aynıdır.
- Özel bir [Box](https://webc.site/zh/ui/Box) düzeni oluştururken `confirmMount(card, done)` `[init, unmount]` döndürür. Düğmelere tıklanınca `done(true)` veya `done(false)` çağrılır; kapatma ve kaldırma işlemleri dış katman tarafından yönetilir.
