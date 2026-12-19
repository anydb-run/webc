# Shirit anësor që ngjitet sipas lartësisë dhe pozicionit të navigimit të sipërm

Shtojini shiritit anësor klasën `.DocRail` dhe vendoseni përkrah tekstit kryesor. Kur faqja rrëshqet, shiriti anësor qëndron poshtë navigimit dhe, nëse përmbajtja është tepër e gjatë, mund të rrëshqet në mënyrë të pavarur.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` kontrollon pozicionin e ngjitjes dhe rezervon 82px si vlerë parazgjedhëse.
- `--rail-gap` kontrollon zbrazëtinë e poshtme dhe rezervon 20px si vlerë parazgjedhëse. Lartësia maksimale përkulet nga `100dvh` duke zbritur këto dy largësi.
- [Menu](https://webc.site/zh/ui/Menu) dhe [Timeline](https://webc.site/zh/ui/Timeline) tashmë përfshijnë stilet e shiritit anësor. Rregullimi me shumë shtylla mund të përdoret së bashku me [DocGrid](https://webc.site/zh/ui/DocGrid).
