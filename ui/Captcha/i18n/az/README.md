# Nebula uçuşu doğrulama kodu

Açıq fonlu kartdakı narıncı dinamik nümunəyə baxın; alt hissədəki döyüş təyyarəsini eyni nuxta rəsmi olan ufodan nişanlayın və basıb tutaraq atəş edin. Eyni ufodan 300 milisaniyə davam edən nişan tutma bir can kvadratını düşürür. Dəstəyinizi buradığınızda, nişanı kənara çəkdiyinizdə və ya nişanı dəyişdirdiyinizdə, düşməmiş qalan can çubuğunun hissəsi geri qayıdır. İkinci can düşürmə zamanı ufo digər dörd ufodan təsadüfən birini seçərək yerini dəyişdirir. Parlayan kənarı izləyərək əvvəlki nuxta rəsmiə yenidən nişan alın, dörd kvadratı dolduraraq partlatmağa nail olun. Hər raund 25 saniyə. Geri sayım çubuğu yaşıldan sarıya, son 5 saniyədə qırmızıya keçir və yüngül titrəyir. Səhv nişanı partlatmaq, təsdiqlənmənin uğursuz olması və ya vaxtın bitməsi halında açıq fonlu kartda "Təsdiqlənmə uğursuz oldu" göstərilir. "Bura klikləyib yenidən oyna" düyməsinə klikləyib yenidən məsələ əldə edilir.

- Dəymə ekranında iki barmaqla eyni anda nişan almaq və atəş etmək olar. Masaüstü versiyada siçanla döyüş təyyarəsini sürüşdürün, F düyməsinə və ya atəş düyməsinə basaraq atış edin.
- Məsələ əldə etmək, nümunənin kodunu aydınlatmaq və ya göndəriş gözləməsi 8 saniyədən çox davam edərsə, cari əməliyyat dayandırılır; məsələnin yenidən əldə edilməsi üçün "Yenidən cəhd et" düyməsinə klikləmək lazımdır. Artıq göndərilmiş əməliyyatlar avtomat olaraq təkrar göndərilmir.
- Fokus itəndə nümunə və çəkiliş dayandırılır. Pəncərinin aktivləşməsi gözləndikdə başlatma düyməsi göstərilir, fokus geri qayıtdıqdan sonra avtomat davam edir. Geri sayım davam edir; vaxt keçibsə, səhifəyə qayıtdıqda hələ də təkrar cəhd səhifəsində qalır.
- Narıncı ox ikiölçülü SVG nümunəsinə göstərir. Ufodakı üçölçülü hissəcik nuxta rəsmi təsadüfi bucaqdan başlayaraq şaquli ox ətrafında tam bir dönüş edir və dairəvi göstərilir. Oyun [Captcha3d](../Captcha3d) vasitəsilə təqdim olunur; dil dəyişdirildikdə cari məsələ, nişan mövqeyi və iraq qorunur.

## İnteqrasiya

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` `[id, hint, field]` qaytarır. Sual identifikatoru 16 bayt, nümunə SVG Blob, oyun məlumatları isə Uint8Array formatındadır.
- `submit(id, commands, trace, signal)` `[PASS]` və ya `[RETRY]` qaytarır. Uğursuz cavab yeni məsələ ilə birlikdə verilmir. Şəbəkə xətası birbaşa atılır.
- `commands` hər 50 ms-də bir bayt göndərir. İzlə `[giriş növü, çəkilən vaxt (ms), nümunə nöqtələri]` formatındadır; hər nöqtə göndərilmə anına qədər keçən millisaniyəni, kanvasa nəzərən üfüqi və şaquli koordinatları, eləcə də kəsilmə işarəsini ehtiva edir. Yalnız cari sualın aktiv olduğu müddətdə səhifə boyunca göstərici qeydə alınır, ən çox 63 nöqtə saxlanılır. Hərəkət hadisəsi qeydə alınmadıqda nöqtələr siyahısı boş olur.
- `unmount()` çağrıldıqda dinamiklər, animasiyalar, nümunə ünvanı və tamamlanmamış sorğular təmizlənir. Pəncərə bağlandıqda false, uğurla tamamlandıqda isə true qaytarılır.

Yerli nümayişdə Wasm Worker daxilində çağırılır və əməliyyatları sınamaq üçün uyğundur. Server tərəfində yoxlama tələb olunduqda [Captcha.api](../Captcha.api) istifadə edin.
