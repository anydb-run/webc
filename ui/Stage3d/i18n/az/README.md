# Üçölçrəli kanvas və statik zəmin görüntüsü

WebGPU saxlaqlı birbaşa işə salınır; yer tutucu rəsm çəkilmir, vaxt bitməsi gözləntisi də qurulmır. Yalnız dinamik effektlərin zəiflədilməsi, WebGPU-nun əlçatan olmaması, təşəbbüs və ya çəkiliş uğursuzluğu, eləcə də cihazın itirilməsi hallarında JS vasitəsilə `<img class="StageFallback">` dinamik olaraq yerləşdirilir və ilk kadr bərpa edildikdən sonra avtomatik çıxarılır.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: JS `import` vasitəsilə daxil edilən statik ehtiyat SVG ünvanıdır. CSS-də `::before` və ya `--stage-image` artıq istifadə olunmur.

- `poseMake()`: bu nümunənin animasiya vəziyyətini yaradır.
- `render(device, canvas, pose)`: asinxron şəkildə `[draw, stop, drop]` qaytarır. Ekranı göndərmək mümkün olmadıqda `draw(force, rect)` `false` qaytarır; `drop()` sükütmə dövrü zamanı müvəqqəti render əlavələrini azad edə bilər.
- `animate(host, pose, frame, hide, connect)`: sürücü dövrünü və girişləri əlaqələndirir, təmizləmə funksiyası qaytarır. `frame(force, rect, idle)` yalan dəyər qaytardıqda bu kadr `SKIP` qaytarır, sükət kadrı `STOP` qaytarır; `hide?.()` görünüş sahəsindən çıxanda, səhifənin gizlədilməsində və ya dinamik effektin zəiflədilməsində sinxron reset üçün istifadə olunur.
- `companion`: istənməz əlavə tuval (məsələn, [Üçölçülü yazı loqosu](../../../Word3d/i18n/zh/README.md)), `(device, host, pose)` qəbul edir və `[sync, release, reset, connect, rest]` qaytarır (son iki elementi atmaq olar). Əlavə tuval uğursuz olduqda aktiv tuvalın işləməsinə təsir etmir.
- Birinci quraşdırma zamanı dinamik effekt zəiflədilibsə, komponent cihaz istəmir; dinamik effekt bərpa ediləndən sonra təşəbbüs edilir. Cihazın kömək olmaması, təşəbbüs uğursuzluğu, çəkmə xətası və ya cihazın itirilməsi halında statik şəkil saxlanılır, avtomatik yenidən cəh olunmur.
- İdemnt `unmount()` funksiyasını qaytarır; asinxron təşəbbüs zamanı quraşdırmadan çıxarmaq dövrün yenidən başlanmasına səbəb olmur.

## Tələbə görə ssenari yükləməsi

Ana səhifə görünüşündə `Stage3d/lazy.js` modulundan `lazyStage`-i idxal edin. Çəkici, şəbəkə və şader idxalları ssenari moduluna yerləşdirilir; default export konteyneri qəbul edən və unmount funksiyasını qaytaran mount funksiyasıdır. Görünüş statik düzülüş stillərini əvvəlcədən idxal edir.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Brauzer WebGPU-nu təmin etmədikdə və ya istifadəçi dinamik effektləri azaltmağı aktiv etdikdə, yalnız ehtiyat təsvir göstərilir. Dinamik effektlər bərpa edildikdən sonra ssenari yüklənməyə başlanır. İdxal uğursuz olduqda ehtiyat təsvir saxlanılır; unmount-dan sonra tamamlanan idxal animasiyanı başlatmır.
