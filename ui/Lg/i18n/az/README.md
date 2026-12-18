# Maye şüşənin əsas materialı və dizayn tokenləri

Bütün saytda vahid `:root` CSS vizual və düzən dəyişənləri tokenləri, həmçinin `.Lg` yarımsəlis şüşə səth sinfi təqdim olunur; ana element dəyişənlərinin əvəz edilməsi vasitəsilə mövzu və səhifə eninin bir kliklə fərdiləşdirilməsi dəstəklənir.

## İstifadə nümunəsi

```js
const panel = $div('Lg')
```

## Daxili dəyişənlər və üslublar

- Rəng tokenləri: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Səth qradienti və başlıq teksturası: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, eləcə də vahid şəkildə təyin olunmuş təkraristifadə qradientləri `--bg-ctl` (düymə/seçici şüşə səthi), `--bg-err` (ehtiyat qırmızısı), `--bg-hint` (tema rənginin açıq çaları), `--bg-lift`/`--bg-lift-hot` (açıq rəngli qaldırılmış səth və üzərin gəlmə), `--bg-code` (kod fonu); komponentlər birbaşa `var(--bg-*)` vasitəsilə istinad edir, artıq hər biri üçün ayrıca ehtiyat qradient yazılmır
- Düzen və ritm tokenləri: `--w-max` (qlobal maksimum konteyner eni, standart `1360px`), `--pad-x` (masaüstü `24px` / mobil `16px`), `--sp-sec` (bölmə başlıqlarının yuxarı boşluğu `16px` / mobil `14px`), `--nav-top` (yapışqan yan panelin yuxarı ofseti `68px`; `:root.NavHide` yığılmış vəziyyətdə avtomatik `16px`-ə keçir)
- Üslub sinfi `.Lg`: yarımsəlisaydam dumanlı şüşə fonu, nazik çərçivə və yuxarı hissədə daxili parlaqlıq
