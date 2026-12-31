# Avatar rrethor

Ekzekutoni `webc add Avatar`. Avatar-i shfaqet në listën e llogarive ose në profilin personal; imazhi krehet rreth qendrës për ta bërë rrethor.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` ngarkon imazhin dhe kthen funksionin e çmontimit. Nëse pranë imazhit tashmë ndodhet një nofkë, teksti zëvendësues anashkalohet.
- Nëse nuk ka adresë avatar-i, nuk kërkohet ngarkim. Nëse ngarkimi i imazhit dështon, komponenti heq vetë, pa shfaqur shkronjën e parë, imazh zëvendësues ose imazh të dëmtuar.
- Për avatarët statikë mund të përdoret eksporti me emër `avatarClass(dom, cls, alt?)`. Për `.Avatar.Sunset` caktoni `background-image: url('./svg/sunset.svg')`, pastaj thirrni `avatarClass(host, 'Sunset', 'Mira')`. Vlera e kthyer është gjithashtu një funksion çmontimi.
- Diametri parazgjedhor është 40 pikselë; madhësia mund të rregullohet duke vendosur `--avatar-size` në kontejner. Kur dilni nga faqja, thirrni `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) përdor adresat opsionale të avatarëve nga lista e llogarive. Avatar-i vendoset në fund të rreshtit të llogarisë. Avatarët e llogarive nga të cilat është dilur marrin filtr gri, ndërsa llogaritë e tjera mbajnë ngjyrat origjinale.
