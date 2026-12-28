# Dairəvi geri sayım

Qara dairəvi qövs zaman keçdikcə qısalır, mərkəzdə isə qalan saniyələr göstərilir. Düymə mətninin yanında yerləşdirilə və ya ayrıca istifadə oluna bilər.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` işəsalma funksiyasını və silmə funksiyasını qaytarır. İşəsalma zamanı dərhal geri zəng edilir, bundan sonra hər saniyə yenilənir, başa çatdıqda isə `0` qiyməti ilə geri zəng edilir və dairə gizlədilir.
- `init(seconds, end?)` ümumi saniyə sayını və isteğe bağlı bitiş zamanı markasını (millisaniyədə) qəbul edir. Bitiş zamanı göstərilmədikdə sayım hazırkı andan başlayır. Mövcud geri sayımı bərpa etmək üçün əvvəlki ümumi saniyə sayı və bitiş zamanı ötürülür, qövs isə cari irəliləyişini saxlayır.
- `init` funksiyasının təkrar çağırılması əvvəlki sayımı əvəz edir. `init(0)` sayımı dərhal başa çatdırır, `unmount()` isə zamanlayıcını silir və dairəni çıxarır.
