# Dairesel Geri Sayım

Siyah dairesel yay zamanla kısalır, merkezde kalan saniye sayısı gösterilir. Düğme metninin yanına yerleştirilebilir veya bağımsız olarak kullanılabilir.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` bir başlatma işlevi ve bir kaldırma işlevi döndürür. Başlatıldığında anında bir geri çağırma yapılır, ardından her saniye bir kez güncellenir; sonlandığında `0` değerini geri çağırır ve dairesel yayı gizler.
- `init(seconds, end?)` toplam saniye sayısını ve isteğe bağlı bitiş zaman damgasını (milisaniye) alır. Bitiş zaman damgası belirtilmezse sayım o andan itibaren başlar. Mevcut bir geri sayımı devam ettirmek için önceki toplam saniye sayısını ve bitiş zaman damgasını iletin; dairesel yay mevcut ilerlemesini korur.
- `init` fonksiyonunun tekrar çağrılması önceki sayımı değiştirir. `init(0)` anında sonlandırır, `unmount()` zamanlayıcıyı temizler ve dairesel yayı kaldırır.
