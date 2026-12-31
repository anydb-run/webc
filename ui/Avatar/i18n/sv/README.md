# Runda profilbilder

Kör `webc add Avatar`. Visa profilbilden i kontolistan eller i profilinformationen, där bilden beskärs till en cirkel med mitten som fokus.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` monterar bilden och returnerar en avmonteringsfunktion. Om ett namn redan visas bredvid bilden utelämnas alt-texten.
- Behöver inte monteras om det saknas bildadress. Om laddningen misslyckas tas komponenten bort automatiskt, utan initialbokstav, platsmarkör eller trasig bild.
- Statiska profilbilder kan exporteras med namnet `avatarClass(dom, cls, alt?)`. Ange `background-image: url('./svg/sunset.svg')` för `.Avatar.Sunset` och anropa `avatarClass(host, 'Sunset', 'Mira')`. Returnerar också en avmonteringsfunktion.
- Standarddiametern är 40 pixlar. Störleken justeras genom att ställa in `--avatar-size` på behållaren. Anropa `unmount()` när sidan lämnas.

[Auth](https://webc.site/zh/ui/Auth) använder den valfria bildadressen från kontolistan. Profilbilden placeras i slutet av kontoraden. Utloggade konton visas med gråskalefilter, andra konton behåller sina originalfärger.
