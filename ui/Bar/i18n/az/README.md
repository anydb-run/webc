# Gecikmə ilə görünən yuxarı yeniləmə proqres çubuğu (tək nüsxə idempotentliyi və paralel saymanı dəstəkləyir)

Ekranın yuxarı kənarında gecikmə ilə görünən yükləmə proqres çubuğu göstərir; sürətli sorğuların yanıp-sönməsindən qaçmaq üçün gecikmə standart olaraq 200 millisekunddur, bir neçə paralel çağırış avtomatik şəkildə eyni proqres çubuğunda birləşdirilir.

## Birləşdirmənin əsas nöqtələri

Tək bir asinxron tapşırığı birbaşa `barRun(fn)`-ə təhvil vermək olar; icra başa çatdıqda və ya xəta yarandıqda sayğac dayanacaq. Əl ilə birləşdirərkən hər `barStart()` çağırışında öz `done` funksiyanızı qeyd etməlisiniz. Məsələn, `() => barStart()` funksiyasını [marşrutlaşdırma](https://webc.site/zh/ui/router) sisteminin `setOnStart` metoduna təhvil versəniz, marşrutlaşdırma cari naviqasiya başa çatdıqda onu çağıracaq.

## İstifadə nümunəsi

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametrlər və ixraclar

- `barStart(delay_ms = 200, host = null)`：Bir yükləmə sayımını başladır və idempotent `done()` bitirmə funksiyasını qaytarır; `done()`-in təkrar çağırılması təhlükəsizdir
- `barRun(fn, delay_ms = 200, host = null)`：Asinkron tapşırığı sarıyır, proqres çubuğunu avtomatik başladır və dayandırır, tapşırığın nəticəsini qaytarır
- `barDone(host)`：Göstərilən host üzərində proqres çubuğunu məcburi şəkildə tamamlayır və təmizləyir
- `delay_ms`：Gecikmə ilə görünmə müddəti (millisekundla); `0` dərhal görünmə deməkdir
- `host`：Yerləşdiriləcək konteyner düyünü; standart olaraq `document.body`
- Standart ixrac `barStart` ilə eynidir
