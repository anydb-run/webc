---
publish: false
---

# Uçuş doğrulama kodunun ikili arayüzü

WebC kök dizininde `bun run captcha` komutunu çalıştırarak yerel Bun hizmetini başlatın. Demo, sunucuyla aynı Wasm dosyasını paylaşır.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Zorlama almak için `/captcha` adresine POST gönderilir. Yanıt sırasıyla 16 baytlık zorlama kimliği, 2 baytlık SVG uzunluğu, SVG ve 4333 baytlık oyun verisidir. Oyun verisi 8 baytlık hareket tohumu, 5 baytlık başlangıç yönü ve 4320 baytlık iç içe parçacık verisinden oluşur. Her ufolub 288 parçacık içerir; her parçacık üç baytla üç boyutlu konum ve parlaklığı temsil eder. Sunucu, bilette saklanan tohumu kullanarak seyri, sürekli isabeti ve ışınlamayı yeniden oynatır; istemcinin konum veya ışınlama olayı göndermesine gerek yoktur.
- Doğrulama, zorlama kimliği, 2 baytlık işlenen değer, 4 baytlık yörünge betimleyicisi, kare başına işlemler ve yörüngeyi `/captcha/verify` adresine gönderir. Sabit 20 adım/sn; en fazla 500 adım ve 63 yörünge noktası. 22 baytlık başlık + işlemler ve yörünge; toplam paket en fazla 837 bayt. İstemci sıkıştırılmamış ikili istek gövdesi gönderir ve `Content-Length` zorunludur. Her işlemin en üst biti ateşlemeyi, geriye kalan 7 bit kaydırıcı konumunu belirtir.
- Çok baytlık tamsayılar little-endian sırada; mesaj türü `application/octet-stream` şeklindedir. gzip destekleniyorsa yanıtlar sıkıştırılır. Doğrulama başarılıysa 204, başarısızsa 422 döndürülür. Her ikisinin de yanıt gövdesi yoktur. Yeniden dene düğmesine tıklanınca istemci ancak yeniden zorlama alır. Her bilet yalnız bir kez doğrulanır.
- Bun sunucusu `maxRequestBodySize` değerini 837 olarak yapılandırır. Doğrulama rotası, uzunluk bilgisi bulunmayan istekleri (411), aşırı uzun istekleri (413) ve içerik kodlaması taşıyan istekleri (415) reddeder. Wasm, yeniden oynatma öncesinde adım sayısını, süreyi ve toplam uzunluğu kontrol eder.
- Sunucu, `onTrace` isteğe bağlı geri çağırması aracılığıyla `{ id, commands, trace, passed }` nesnesini okur. Demo, biletleri işlem içinde saklar ve iş oturumlarına bağlamaz.
