# Ronde profielfoto

Voer `webc add Avatar` uit. Toon die profielfoto in die rekeninglys of persoonlike profiel; die beeld word in die middel in 'n sirkel afgesny.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` koppel die beeld en gee 'n ontkoppelingsfunksie terug. Laat die plaasvervangende teks weg wanneer 'n bynaam reeds langs die beeld verskyn.
- Geen koppel is nodig wanneer geen profielfoto-adres beskikbaar is nie. As die beeld nie laai nie, verwyder die komponent homself; dit toon nie die eerste letter, 'n plaashouerbeeld of 'n beskadigde beeld nie.
- Statiese profielfoto's kan die naamgewe eksploot `avatarClass(dom, cls, alt?)` gebruik. Stel `background-image: url('./svg/sunset.svg')` in vir `.Avatar.Sunset` en roep `avatarClass(host, 'Sunset', 'Mira')` aan. Die terugwaarde is eweneens 'n ontkoppelingsfunksie.
- Die verstekde deursnee is 40 piksels; stel `--avatar-size` op die houer in om die grootte aan te pas. Roep `unmount()` aan wanneer die bladsy verlaat word.

[Auth](https://webc.site/zh/ui/Auth) gebruik die opsionele profielfoto-adres van die rekeninglys. Die profielfoto verskyn aan die einde van die rekeningreël. Profielfoto's van uitgelogde rekeninge gebruik 'n grysfilter; ander rekeninge behou hul oorspronklike kleure.
