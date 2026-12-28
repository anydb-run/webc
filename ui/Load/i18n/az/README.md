# Təmiz CSS yüklənmə animasiyası

Yalnız `Load` komponentini əlavə etmək dairəvi yüklənmə animasiyasını göstərmək üçün kifayətdir. Səhifədə `Lg` artıq əlavə olunubsa, onun rəng sxemindən və şüşəvari fonundan istifadə ediləcək; dairənin rəngini `--c-load` vasitəsilə də təyin etmək mümkündür. Komponent dinamik effektləri azaldan sistem parametrlərinə avtomatik uyğunlaşır və JS olmadan işləyir.

## Inteqrasiya qaydaları

`Load` düyününü gözlənilən sahəyə yerləşdirin. Sorğu başladılarkən konteynerə `aria-busy` atributunu təyin edin, bitdikdə isə göstəricini silib vəziyyəti əvvəlki halına qaytarın. Düymə daxilində `Load Sm` istifadə edərək eyni zamanda nativ `disabled` atributunu təyin edin; onun nə vaxt bərpa olunacağını çağırıcı tərəf idarə etməlidir.

## İstifadə nümunəsi

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Üslub siniflərinin izahı

- `.Load`: standart `24x24px` halqavari yüklənmə göstəricisi
- `.Load.Sm`: kompakt `16x16px` sətrdaxili və ya düymə ölçülü göstərici
- `.Load.Big`: `36x36px` diqqətçəkən yüklənmə göstəricisi
- `.LoadBox` yüklənmə animasiyasını məzmun sahəsinin ortasında göstərir və standart minimum hündürlüyü `120px`-dir.
- `.LoadBox.LoadFloat` yüklənmə animasiyasını ekranın ortasında göstərir. Bu, pop-up kodu hələ yüklənməyib və səhifədə pop-up konteynerinin olmadığı mərhələlər üçün uyğundur. Klikləri blok etmir.
