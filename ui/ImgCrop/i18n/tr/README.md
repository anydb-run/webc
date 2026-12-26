# Orijinal resim üzerinde kırpma alanını seçin

Üstteki küçük resme tıklayarak orijinal resmi beş farklı en-boy oranıyla deneme amaçlı kırpabilirsiniz. Örnek değiştirildiğinde seçim çerçevesi resmin merkezine döner. Alttaki yükleme simgesiyle yerel bir resim seçebilirsiniz.

Orijinal resim, kırpma alanının genişliğine orantılı olarak yayılır. Resmin yüksekliği görünüm alanı yüksekliğinin %40'ını aştığında kaydırarak görüntüleyebilirsiniz; mobil cihazlarda seçim çerçevesinin dışından yukarı veya aşağı kaydırabilirsiniz. Önizleme ve yükleme düğmeleri her zaman kırpma alanının altında yer alır.

Konumu ayarlamak için seçim çerçevesini sürükleyin veya herhangi bir köşesini ya da iki parmağınızla boyutunu değiştirin. Çerçevenin dışına tıklayarak seçim çerçevesini o konuma taşıyabilirsiniz. Alttaki alanda dairesel profil resmi anlık olarak önizlenir; dışa aktarma sırasında karenin dört köşesi korunur.

## Minimum kırpma boyutu

`ImgCrop(dom, url, onReady?, min_size?)` fonksiyonunun dördüncü parametresi, kırpma çerçevesinin orijinal resim üzerindeki minimum kenar uzunluğudur. Birimi pikseldir ve pozitif bir tam sayı gönderilmelidir. Varsayılan olarak 128 px'lik bir profil resminin 2x ekranda görüntülenmesine göre hesaplanır ve minimum kenar uzunluğu 256 pikseldir. Farklı cihazlarda aynı standart uygulanır ve gönderilen değer doğrudan etkinleşir.

Örneğin, `ImgCrop(dom, url, undefined, 320)` çağrısı seçim çerçevesinin en az 320 × 320 piksel olmasını gerektirir. Orijinal resmin herhangi bir kenarı 320 pikselden küçükse arayüz, resmin yeniden seçilmesini ister. Dışa aktarılacak 512 × 512 boyutundaki resmin orijinali büyütmeyecek şekilde korunması gerekiyorsa `512` değeri gönderilmelidir.

## Resmi kaydetme

Kaydetme düğmesi dış formun içine yerleştirilmiştir. Kullanıcı kaydetmeye tıkladığında, çağıran taraf `file()` ile kırpma sonucunu alır.

Orijinal resme odaklandıktan sonra yön tuşlarıyla seçim çerçevesini hareket ettirebilir, Shift tuşuna basılı tutarak piksel hassasiyetinde ayarlama yapabilirsiniz. Artı tuşuyla seçim çerçevesini büyütüp eksi tuşuyla küçültebilirsiniz.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url`, mevcut profil resmi adresi olabileceği gibi yerel bir dosyanın geçici adresi de olabilir. Farklı etki alanındaki resimler için resim hizmetinin, mevcut sayfanın CORS aracılığıyla okumasına izin vermesi gerekir. Önizlemenin sağındaki yükleme simgesine tıklayarak JPG, PNG veya WebP formatında bir resim yeniden seçilebilir.
- `onReady(ready)` isteğe bağlıdır. Yükleme başladığında veya resim değiştirildiğinde `false` değeri gönderilir. Resim çözülürken [Yükleme](https://webc.site/zh/ui/Load) gösterilir; yalnızca boyutlar uygun olduğunda ve önizleme çizimi tamamlandığında `true` değeri gönderilir.
- `stage` orijinal resmi ve seçim çerçevesini görüntüler ve klavye odağını alır. `canvas` ise kırpma önizlemesini gösterir.
- `file()` asenkron olarak 512 × 512 boyutunda bir PNG dosyası döndürür. Resim henüz hazır değilse `null` döndürür. Bileşen yalnızca kırpma işlemini üstlenir; yükleme işlemi çağıran taraf tarafından yönetilir.
- `unmount()` bileşeni kaldırır ve iç resim değişimi sırasında oluşturulan geçici adresleri serbest bırakır. Gönderilen geçici adresin serbest bırakılması, bileşen kaldırıldıktan sonra çağıran taraf tarafından yapılır.
