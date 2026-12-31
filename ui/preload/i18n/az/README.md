# preload modulu əvvəlcədən yükləmə

`preload(loader)` `[load, peek]` qaytarır. `load()` ilk dəfə çağırıldıqda yükləmə başlayır; eyni modul üçün eyni vaxtda edilən çağırışlar eyni Promise-dən istifadə edir. Uğursuzluqdan sonra növbəti çağırışda yükləmə yenidən başlanır. `peek()` artıq yüklənmiş modulu sinxron şəkildə qaytarır, yükləmə hələ tamamlanmamışsa, `undefined` qaytarır.

`onIntent(button, load)` imleç elementin üzərinə keçdikdə, basıldıqda və ya klaviatura fokuslandıqda əvvəlcədən yükləmə aparır və dinləməni dayandıran funksiya qaytarır. Təklif olunur yalnız modulu əvvəlcədən yükləmək, istifadəçi kliklədikdən sonra isə biznes məlumatlarını tələb etmək, gözləmə və təkrar cəhd prosesini `lazyView` və ya `lazyDialog` vasitəsilə göstərmək.

## Parametrlər və ixraclar

- `loadCached(loader)` yükləmə funksiyasını qaytarır. İlk çağırma və paralel çağırışlar eyni Promise-dən istifadə edir; uğurlu olduqda əvvəlcədən yadda saxlanmış dəyər sinxron şəkildə qaytarılır, uğursuz olduqda isə yenidən cəhd etmək mümkündür. Bu, artıq yüklənmiş komponentlərin sinxron şəkildə bağlanması tələb olunan hallar üçün uyğundur.
- `loadOnce(loader)` yalnız yükləmə funksiyasını qaytarır; bu, nəticəni sinxron oxumağa ehtiyac duymayan düymələr və pop-up pəncərələr üçün uyğundur. Eyni vaxtda edilən çağırışlar eyni Promise-dən istifadə edir, uğursuzluqdan sonra isə cəhd təkrarlanabilir.
- `preload(loader)`: `loader()` Promise və ya gözlənilə bilən modul idxal nəticəsi qaytarır. `load()` ortaq yükləmə Promise-i qaytarır; yükləmə uğursuz olarsa, növbəti cəhd üçün keş təmizlənir, `peek()` isə artıq tamamlanmış modulu qaytarır.
- `onIntent(el, load)`: `el` elementinin `pointerenter`, `pointerdown` və `focus` hadisələrini dinləyir və `load()` funksiyasını çağırır, dinləməni dayandıran funksiya qaytarır. Hadisə baş verdikdə yükləmə səhvləri nəzərə alınmır; əsas yükləmə zamanı `load()` yenidən çağırılaraq səhv emal edilə bilər.
