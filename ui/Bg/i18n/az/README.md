# Sızsız ipək yumşaq işıqlı kətan fonu

Bütün sayt üçün vahid açıq boz-ağ ipək yumşaq işıqlı fon və əsas tipqrafika sıfırlanmasını təmin edir; `.Bg` vasitəsilə müstəqil kətan konteynerlərində təkrar istifadə oluna bilər.

## Birləşdirmənin əsas nöqtələri

Tətbiqin giriş nöqtəsində `import './ui/Bg/_.js'` ifadəsini bir dəfə idxal etmək bütün səhifənin fonu və şrift qaydalarını tətbiq etmək üçün kifayətdir. Yerli konteynerlər üçün `Bg` sinfindən istifadə edin. Qoşma geri çağırması və ya söndürmə desriptoru yoxdur.

## İstifadə nümunəsi

```js
const canvas = $div('Bg')
```

## Üslub izahı

- `@layer base` daxilində `html, :host` üçün qlobal qeyri-serif dəyişən `t` şriftini, hamar sürüşməni və şrift incəliklərini vahid şəkildə təyin edin; komponentlərin yerli prioritetini örtməməyə diqqət yetirin
- `html, body` üçün sabit viewport fonunu `svg/bg.svg` və əsas mürəkkəb rəngi `var(--c-ink, #111)` avtomatik təyin edin
- `code, kbd, samp, pre` və `.Mono` alət sinfi (`.Mono > input` / `.Mono > textarea` daxil olmaqla) üçün vahid monospaced `c` şriftini konfiqurasiya edin, həmçinin forma elementləri üçün `font-family: inherit` seçiminə keçin
- `.Bg` üslub sinfi yerli blokların fonunu doldurmaq üçün birbaşa istifadə oluna bilər
