# Texniki qrafikada ölçü qeydləri üçün overlay qatı

WebGPU çəkiliş düzəyi ilə birlikdə real vaxt rəqəmsi qeydləri göstərən vektor overlay qatı. Yüksək həndisə ekranlarında açıqlıq saxlanılır, əlavə tekstura yaddaş və şeyder xərci yoxdur; miqyas geri çəkildikdə düyün avtomatik sökülür.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` — overlay qatını daşıyan konteynerdir; `spec_li` — qeyd tuplesi massividir `[x, y, value_units, align, prefix]`, burada `align` `0` (sol düzəliş), `1` (orta düzəliş), `2` (sağ düzəliş) qiymətlərini qəbul edir, `prefix` isə ixtiyari parametrdir (məsələn, diametr simvolu `Ø `).
- `opt` parametrləri: `span` (görünüş çərçivəsinin kənar uzunluğu, standart `128`), `font_size` (SVG istifadəçi vahidi font ölçüsü, standart `3.25`), `ink` (RGB normalizasiya olunmuş massiv), `flip_y` (Y oxunu WebGPU-də yuxarı istiqamətin müsbət olması ilə uyğunlaşdırmaq üçün çevrilib-çevrilməməsi, standart `true`), `count` (irəliləyiş ilə yanaşı axar sayğac təsiri, standart `true`), `slide` (sürüşmə ofseti, standart `1.6`), `decimals` (kəsr rəqəmlərinin sayı, standart `2`).
- `update(prog_li, unit?, alpha?)`: hər element üçün `0..1` irəliləyiş və real vaxt miqyas amili əsasında rəqəmlərin və mövqelərin yenilənməsi; irəliləyiş `1`-ə yaxınlaşdıqda dəqiq son qiymətə avtomatik yapışdırılır, dəyişiklik olmadıqda DOM yazma atlanır; bu çərçvədə yeniləmə baş verib-verməməsi qaytarılır.
- Sərhəd şərtləri: vahid sonu göstərilmir, sayğac titrəməsinin qarşısını almaq üçün sabit enli rəqəmlər istifadə olunur; bütün qeydlərin şəffaflığı `0.002`-dən yuxarı olmadıqda `<svg>` düyünü avtomatik silinir; `unmount()` idempotent şəkildə çağırıla bilər.
