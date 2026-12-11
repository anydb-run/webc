# Maye şüşənin əsas materialı və dizayn tokenləri

Bütün saytda vahid `:root` CSS vizual və düzən dəyişənləri tokenləri, həmçinin `.Lg` yarımsəlis şüşə səth sinfi təqdim olunur; ana element dəyişənlərinin əvəz edilməsi vasitəsilə mövzu və səhifə eninin bir kliklə fərdiləşdirilməsi dəstəklənir.

## İstifadə nümunəsi

```js
const panel = $div('Lg')
```

## Daxili dəyişənlər və üslublar

- Rəng tokenləri: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Səth qradientləri və başlıq teksturası: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Düzən və ritm tokenləri: `--w-max` (qlobal maksimum konteyner eni, standart `1360px`), `--inset-x` (kapsul/sol panel üçün optik daxili boşluq kompensasiyası `21px`), `--pad-x` (masaüstü `24px` / mobil `16px`), `--sp-sec` (bölmə başlıqlarının yuxarı boşluğu `16px` / mobil `14px`), `--nav-top` (sabit sol panelin yuxarı yerdəyişməsi `68px`; `:root.NavHide` yığılmış vəziyyətdə avtomatik `16px`-ə keçir)
- Üslub sinfi `.Lg`: yarımsəlisaydam dumanlı şüşə fonu, nazik çərçivə və yuxarı hissədə daxili parlaqlıq
