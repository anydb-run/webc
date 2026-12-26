# Rəsmi saytın ana səhifəsində üçölçülü loqo

Üçölçülü loqo üçün düz kontur xətti, diaqonal kəsik, keramika qatlı maye rəngləmə, üçölçülü çərçivə uzantısı və əsas səth maye rəngləməsi dəstəklənir; həmçinin diaqonal kəsim ilə uçuş, sıçrayaraq qalxaq və kliklə təkrar oynatma effektləri mövcuddur. [Stage3d](../../../Stage3d/i18n/zh/README.md) vasitəsilə statik rəsm ilə kənav arasındakı keçid təmin olunur, [wgpu](../../../wgpu/i18n/zh/README.md) əsasında WebGPU renderlanması həyata keçirilir; qurğu əlçatmaz olduqda və ya hərəkətin azaldılması aktivləşdirildikdə yerləşdirilmiş SVG göstərilir.

Konteyner eyni anda həm `Stage3d`, həm də `Logo3d`-ni elan etməlidir və canvas ilk uşaq element kimi yerləşdirilməlidir; konteynerin eni stil vasitəsilə müəyyən edilir. Ehtiyat SVG JS `import` vasitəsilə [Stage3d](../../../Stage3d/i18n/zh/README.md)-ə ötürülür və yalnız hərəkət effektləri azaldıldıqda, WebGPU mövcud olmadıqda və ya xəta baş verdikdə quraşdırılır.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// İxtiyari: üçölçülü yazı nişanını sinxron idarə etmək
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` – kanvaslı konteyner, `companion` – ixtiyari müşayiq komponent (məsələn, [Üçölçülü yazı nişanı](../../../Word3d/i18n/zh/README.md)).
- Söz nişanı sinxron ötürüldükdə, əsas başlıq və qısa təsvir eyni vaxtda yazılmağa başlayır; boş əsas xətt yazı ilə birlikdə uzanır. Baza qatı yerində əyri xətlərlə döşənir, sonra daha alçaq orta qat aralayıcısı və daha hündür, əyri xətti olmayan boş yuxarı qat skeleti qaldırılır, ardınca mərhələli şəkildə maye doldurulur və baza qatına geri enir. İkona klikləməklə yenidən oxudulur. Mətnin ümumi müddəti [animasiya cədvəli](../../js/timing.js)-ndəki `TITLE_DRAW` parametrində tənzimlənir; ikonun uçaraq daxil olma sürəti dəyişmir.
- Idempotent unmount funksiyası `unmount()` qaytarılır; çağırıldıqda döngə dayanır, imleç əlaqələri kəsilir və GPU resursları buraxılır.
