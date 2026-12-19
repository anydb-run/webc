# Maye şüşənin əsas materialı və dizayn tokenləri

Bütün saytda vahid `:root` CSS vizual və düzən dəyişənləri tokenləri, həmçinin `.Lg` yarımsəlis şüşə səth sinfi təqdim olunur; ana element dəyişənlərinin əvəz edilməsi vasitəsilə mövzu və səhifə eninin bir kliklə fərdiləşdirilməsi dəstəklənir.

## Birləşdirmənin əsas nöqtələri

Şüşə materialından istifadə edən komponentin giriş nöqtəsində `./ui/Lg/_.js` faylını idxal edin. Konteynerə birbaşa `Lg` sinfini əlavə edin və ya komponentin üslabında aşağıdakı dəyişənlərdən istifadə edin. Mövzu üstünlükləri müvafiq konteynerdə tətbiq edilməlidir, JavaScript geri çağırışlarını qeydiyyatdan keçirməyə ehtiyac yoxdur.

## İstifadə nümunəsi

```js
const panel = $div('Lg')
```

## Ümumi ikonalar

`mask-image` vasitəsilə `--ico-chevron` (bükülmüş ox), `--ico-check` (qeyd işarəsi) və ya `--ico-clear` (dəyirmi silmə işarəsi) ikonalarından istifadə edin və `currentColor` ilə mətnin rənginə uyğunlaşdırın. Bükülmüş ox default olaraq sağa yönəlir. `scale var(--ico-forward-x) 1` irəliləməni, `scale var(--ico-back-x) 1` isə geri qayıtmanı ifadə edir. İstiqamət ən yaxın `dir="rtl"` və ya `dir="ltr"` konteynerinə uyğunlaşır.

## Daxili dəyişənlər və üslublar

- Rəng tokenləri: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Səth qradienti və başlıq teksturası: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, eləcə də vahid şəkildə təyin olunmuş təkraristifadə qradientləri `--bg-ctl` (düymə/seçici şüşə səthi), `--bg-err` (ehtiyat qırmızısı), `--bg-hint` (tema rənginin açıq çaları), `--bg-lift`/`--bg-lift-hot` (açıq rəngli qaldırılmış səth və üzərin gəlmə), `--bg-code` (kod fonu); komponentlər birbaşa `var(--bg-*)` vasitəsilə istinad edir, artıq hər biri üçün ayrıca ehtiyat qradient yazılmır
- Düzen və ritm tokenləri: `--w-max` (qlobal maksimum konteyner eni, standart `1360px`), `--pad-x` (masaüstü `24px` / mobil `16px`), `--sp-sec` (bölmə başlıqlarının yuxarı boşluğu `16px` / mobil `14px`), `--nav-top` (yapışqan yan panelin yuxarı ofseti `68px`; `:root.NavHide` yığılmış vəziyyətdə avtomatik `16px`-ə keçir)
- `.Lg` yarımşəffaf buzlu şüşə fonu, nazik çərçivə və yuxarı işıqlandırma təmin edir.
- `.LgPanel` açılan qat üçün çərçivə, kölgə və görünüş sahəsinin ölçü məhdudiyyətlərini təmin edir. `.LgOption` Flex vasitəsilə seçim adını və köməkçi mətni ayrı sütunlarda hizalayır.
- `.LgEllipsis` mövcud eni aşan bircə sətirli mətni üç nöqtə ilə göstərir. Daxil edilmiş Flex konteynerində yerləşdirildikdə, daralması lazım olan ana elementə `min-width: 0` təyin edin.
