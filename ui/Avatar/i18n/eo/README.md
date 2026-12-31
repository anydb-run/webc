# Rondaj profilbildoj

Rulu `webc add Avatar`. En la konto-listo aŭ en la persona profilo oni montras la profilbildon; la bildo estas centremelkrandita en cirklo.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` alkroĉas la bildon kaj returnas malkroĉan funkcion. Se apud la bildo jam ek
- Kiam mankas adreso de profilbildo, ne necesas monti ĝin. Se la bildŝarĝo malsukcesas, la komponento mem sin forigas, sen montri la unuan literon, anstataŭan bildon aŭ difektitan bildon.
- Por statikaj profilbildoj, la nomita eksporto `avatarClass(dom, cls, alt?)` estas disponebla. Agordu por `.Avatar.Sunset` la valoron `background-image: url('./svg/sunset.svg')`, kaj alvoku `avatarClass(host, 'Sunset', 'Mira')`. La revena valoro ankaŭ estas funkcio por demonti.
- La defaŭlta diametro estas 40 pikseloj; agordu `--avatar-size` sur la ujo por reguli la grandon. Kiam forlasas la paĝon, alvoku `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) uzas la opcionan adreson de profilbildo el la konto-listo. La profilbildo situas ĉe la fino de la konto-linio. Por kontoj, kiuj jam eliris, la profilbildo ricevas grizskalan filtrilon; aliaj kontoj konservas siajn originalajn kolorojn.
