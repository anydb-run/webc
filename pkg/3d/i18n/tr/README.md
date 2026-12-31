# @webc.site/3d

WebC 3D varlıklara yönelik WGSL kompresörü, Rspack yükleyici ve WebGPU doğrulama ölçütü içeren komut satırı aracı. Sıfır çalışma zamanı bağımlılığı; tarayıcıda çözümleme gerektirmez.

Bileşen önizlemesi ve site derlemesi, gölgelendirici sıkıştırma mantığını ortak kullanır. Önizleme girişi bellekte oluşturulur, geçici betik yazılmaz. Betik, sıkıştırıcıyı `import pack from '@webc.site/3d'` varsayılan dışa aktarımı üzerinden kullanır.

## Yükleme ve Otomatik Sıkıştırma

İsteğe bağlı geliştirme bağımlılığı olarak yükleyin:

```sh
bun i -D @webc.site/3d
```

Proje `@webc.site/3d` yüklendikten sonra, `@webc.site/rsbuild` üretim derlemesinde `@webc.site/3d/loader.js` ile tüm `*.wgsl.js` dosyalarını otomatik olarak sıkıştırır; bu paketi kurmamış siteler hiç etkilenmez.

## Komut Satırı

- `webc-3d mesh <varlık_dizini...>`: üretilen dizini, segment sınırlarını ve Safari uyumluluğunu denetler, tarayıcı açmaya gerek yok
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: Gölgeleyiciyi sıkıştırır; ham / gzip / Brotli boyutunu ve sıkıştırma oranını yazar
- `webc-3d check <shader.wgsl.js...>`: `--browser chrome|webkit|safari|both|all` ile tarayıcı seçilir (varsayılan `chrome`; `both`, başlıksız `chrome` ile ekran dışı `webkit`), genişletilmiş ve sıkıştırılmış biçimler eşzamanlı derlenir, hata veya uyarı varsa sıfır olmayan bir durum kodu ile çıkılır
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: varlık dizini içindeki `bench.js` okunur; shader boyutu, başlatma, CPU ve WebGPU süreleri ölçülür
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: `bench.js`'e göre her aşamanın ekran görüntüsü dışa aktarılır; `--diff` belirtilirse piksel hata istatistikleri çıktılır
- `webc-3d preview <assetDir> [-p 3200]`: Koyu/açık arka plan geçişi ve kare hızı gösterimi içeren gerçek zamanlı önizleme sunucusunu başlatır
- `webc-3d audit <target>`: derleme dizini veya URL denetlenir; varsayılan olarak başlıksız `chrome` kullanılır, `--browser webkit` ile macOS ekran dışı WebKit, `--browser both` ile başlıksız çift motor çalıştırılabilir; `--paths` ile sayfa, `--viewports` ile görünüm alanı, `--wait` ile hazır olduktan sonra beklenecek milisaniye belirlenir; üç boyutlu başlık içeren ana sayfa, kontur çizimi tamamlandıktan sonra glif kontrastını doğrular (URL modu, yükleme aşamasındaki başlangıç hatalarını yakalayamaz)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` ile bileşen doğrudan doğrulanır, site derlemesi ve sayfa denetimi atlanır. Animasyonu ayrı görüntülemek için `webc-3d preview ui/Captcha3d` komutunu çalıştırıp ekrana tıklayarak yeniden oynatma yapılabilir. Bileşenin `bench.js` dosyası `cssHeight` ile yüksekliği belirler; `fixture()` ile Bun'da örnek bayt üretir; tarayıcıdaki `poseMake(data)` bu örneği alır.
- `webc-3d verify <derleme_dizini> <varlık_dizini...> -o <çıktı_dizini>`: teslimat öncesinde ızgaralar, shader'lar, referans testleri, anahtar kareler ve gerçek sayfalar denetlenir; aynı turda tek bir başlıksız tarayıcı veya Safari otomasyon penceresi yeniden kullanılır ve tamamlanma, hata veya kesme sinyali alındığında serbest bırakılır; varsayılan olarak başlıksız çift motor `both` (`chrome` + ekran dışı `webkit`) kullanılır, yalnızca `--browser safari` veya `all` açıkça belirtildiğinde gerçek Safari penceresi açılır, `WEBC_SAFARI_DRIVER=mcp` ile sistem MCP sürücüsü çağrılabilir, `WEBC_SAFARI_DRIVER=tp` ile teknik önizleme sürümü ayrı ayrı doğrulanabilir; başarısızlıkta sıfır olmayan bir durum kodu döndürülür
- Ekran dışı `webkit` sürücü kaynak kodu `native/webkit/` altında yer alır; ilk çalıştırmada `zig cc` (düşüş durumunda `/usr/bin/clang`) otomatik olarak derleme için kullanılır ve sonuç `.cache/webkit-runner` içinde önbelleğe alınır
- Safari otomasyonu yetkilendirilmemişse araç yalnızca etkileşimsiz yetkilendirmeyi dener; yetki eksikse veya parola girişi istenirse doğrudan hata döner

## Gölgeleyici Kısıtlamaları

- Yalnızca İngilizce tanımlayıcılar, ondalık kayan nokta sabitleri ve satır içi yorumlar kullanın; blok yorumlar sıkıştırmayı başarısız kılacaktır
- Giriş noktası adlarını (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), özellik adlarını ve vektör bileşenlerini koruyun
- Sıkıştırma kurallarını değiştirdikten sonra derleme ve görüntü denkliğini `webc-3d check` ve `webc-3d shot --diff` ile doğrulayın
