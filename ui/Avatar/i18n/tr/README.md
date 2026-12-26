# Yuvarlak Profil Resmi

`webc add Avatar` komutunu çalıştırın. Hesap listesinde veya kişisel profilde profil resmini görüntüler; resimler merkezden kırpılarak yuvarlak hale getirilir.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` resmi bağlar ve kaldırma işlevini döndürür. Resmin yanında zaten bir takma ad varsa alternatif metin atlanır.
- Profil resmi adresi yoksa bağlama işlemine gerek yoktur. Resim yüklenemezse bileşen kendiliğinden kaldırılır; ilk harf, yer tutucu görsel veya bozuk resim gösterilmez.
- Statik profil resimleri için adlandırılmış dışa aktarma `avatarClass(dom, cls, alt?)` kullanılabilir. `.Avatar.Sunset` sınıfına `background-image: url('./svg/sunset.svg')` ayarını yapın ve `avatarClass(host, 'Sunset', 'Mira')` komutunu çağırmanız yeterlidir. Dönen değer de bir kaldırma işlevidir.
- Varsayılan çap 40 pikseldir. Kapta `--avatar-size` ayarını yaparak boyutu değiştirebilirsiniz. Sayfadan ayrılırken `unmount()` komutunu çağırın.

[Auth](https://webc.site/zh/ui/Auth), hesap listesindeki isteğe bağlı profil resmi adreslerini kullanır. Profil resimleri hesap satırının sonunda yer alır. Oturumu kapatılmış hesapların profil resimlerine grayscale filtresi uygulanırken diğer hesapların resimleri orijinal renklerinde kalır.
