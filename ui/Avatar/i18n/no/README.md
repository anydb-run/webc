# Rundt profilbilde

Kjør `webc add Avatar`. Viser profilbildet i kontolisten eller profilen, der bildet klippes til en sirkel med sentrum som utgangspunkt.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` kobler til bildet og returnerer en avkoblingsfunksjon. Når det allerede er et kallenavn ved siden av bildet, utelates alternativteksten.
- Hvis det ikke finnes en profilbildeadresse, trenger komponenten ikke å koble til. Hvis bildet ikke lastes inn, fjerner komponenten seg selv – ingen initialer, plassholder eller ødelagt bilde vises.
- For statiske profilbilder kan den navngitte utporteringen `avatarClass(dom, cls, alt?)` brukes. Angi `background-image: url('./svg/sunset.svg')` på `.Avatar.Sunset` og kall `avatarClass(host, 'Sunset', 'Mira')`. Returverdien er også en avkoblingsfunksjon.
- Standarddiameter er 40 piksler, og `--avatar-size` på beholderen kan brukes til å justere størrelsen. Kall `unmount()` når du forlater siden.

[Auth](https://webc.site/zh/ui/Auth) bruker den valgfrie profilbildeadressen i kontolisten. Profilbildet plasseres ved enden av kontolinjen. Profilbildet for utloggede kontoer får en gråtonefilter, mens andre kontoer beholder sine originale farger.
