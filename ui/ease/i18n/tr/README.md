# Animasyon İlerlemesi ve Easing

Aynı zaman çizelgesinde glif, konum ve opaklık hesaplanır. Fonksiyonlar yalnızca ihtiyaç durumunda içe aktarılır; tuval veya grafik cihazı gerekmez.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)`, bir değeri 0 ile 1 arasına sınırlar. Bu aralıktaki değerler üzerinde `smooth(x)` çağrıldığında, değişim her iki uçta yavaşlatılır.
- `progress(x, start, end)`, 0 ile 1 arasında sınırlı doğrusal ilerleme döndürür. `ramp` aynı parametrelere sahip olup pürüzsüz ilerleme döndürür. Başlangıç ve bitiş değerlerini yer değiştirmekle geri oynatma sağlanır. İkisi eşitse, ilerleme o anda 0'dan doğrudan 1'e atlar.
- `press(x, start, end, power = 2.2)`, güç ivmeli sıkıştırma ilerlemesi döndürür; ilk bölüm yavaş devreye girer, son bölüm ivmeli olarak yerini bulur. `power` ne kadar büyükse, temas anına kadar olan darbe o kadar kesindir.
- `settle(t, damping = 18, freq = 34)`, temas anından sonraki sönümlü sinüzoidal darbe atılımını döndürür. `t <= 0` olduğunda 0 döner; oturma sırasında hafif çökmeyi ya da sekme efektini katmanlamak için uygundur.
- `mix(a, b, u)`, orana göre interpolasyon yapar. Oran 0 ile 1 aralığını aşarsa orijinal yönde ekstrapolasyon yapılır.
- `follow(from, to, rate, dt, eps = 0)`, geçen saniye `dt`'ye göre hedefe üstel olarak yaklaşır. Pozitif `rate` ne kadar büyükse takip o kadar hızlıdır. Pozitif bir `eps` değeri verildiğinde, kalan mesafe bu değerin altına düştüğünde doğrudan hedef döndürülür; bu, yenilemeyi durdurmayı kolaylaştırır.
- `TURN`, tam bir turun radyan cinsinden değerini ifade eder.

Fonksiyonlar oynatma durumu saklamaz, zamanlayıcı oluşturmaz, kaldırma gerektirmez.
