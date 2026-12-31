# Rhaglwytho modiwlau

Mae `preload(loader)` yn dychwelyd `[load, peek]`. Dim ond pan gaiff `load()` ei alw am y tro cyntaf y dechreir llwytho; mae galwadau cyfoes ar yr un modiwl yn rhannu un Promise. Os fethodd, caiff ei ail-lwytho ar y galw nesaf. Mae `peek()` yn dychwelyd y modiwl a lwythwyd yn gydamserol, neu `undefined` os nad yw wedi cwblhau.

Mae `onIntent(button, load)` yn rhaglwytho pan fydd y pwyntiwr yn mynd i mewn, yn cael ei wasgu, neu pan fydd ffocws bysellfwrdd ar y botwm, ac yn dychwelyd ffwythiant i ddileu'r gwrando. Argymhellir rhaglwytho'r modiwl yn unig, aros nes i'r defnyddiwr glicio cyn gofyn am ddata busnes, ac defnyddio `lazyView` neu `lazyDialog` i ddangos aros a hateisio.

## Paramedrau ac allforio

- `loadCached(loader)` yn dychwelyd ffwythiant llwytho. Pan gaiff ei alw am y tro cyntaf neu'n gydamserol, mae'n rhannu'r un Addewid; pan fydd yn llwyddiannus, mae'n dychwelyd y gwerth storied yn gydamserol, ac os yw'n methu, gellir ailgeisio. Addas ar gyfer achosion sydd angen mowntio cydrannau sydd eisoes wedi'u llwytho'n gydamserol.
- Mae `loadOnce(loader)` yn dychwelyd ffwythiant llwytho yn unig, sy'n addas i botymau a ffenestri pop-up nad oes angen darllen y canlyniad yn gydamserol. Mae galwadau cyfoes yn rhannu'r un Promise, a gellir ailgeisio os fethodd.
- `preload(loader)`: mae `loader()` yn dychwelyd Promise neu ganlyniad mewnforio modiwl y gellir aros amdano. Mae `load()` yn dychwelyd y Promise llwytho a rennir; os fethodd y llwytho, cliriwyr y storfa i ganiatáu ailgeisio nesaf, ac mae `peek()` yn dychwelyd y modiwl sydd wedi cwblhau.
- `onIntent(el, load)`: yn gwrando ar ddigwyddiadau `pointerenter`, `pointerdown` a `focus` ar `el` ac yn galw `load()`, gan ddychwelyd ffwythiant i ddileu'r gwrando. Pan fydd digwyddiad yn cael ei sbarduno, anwybyddir gwallau llwytho; gellir galw `load()` eto ar gyfer y llwytho swyddogol a thrin gwallau.
