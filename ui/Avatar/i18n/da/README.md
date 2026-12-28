# Cirkulære profilbilleder

Kør `webc add Avatar`. Vis profilbilledet i kontolisten eller i profiloplysningerne; billedet beskæres til en cirkel med centrum i midten.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` monterer billedet og returnerer en afinmonteringsfunktion. Udelader alternativteksten, hvis der allerede står et brugernavn ved siden af billedet.
- Hvis der ingen adresse til profilbilledet findes, skal der ikke monteres noget. Hvis indlæsningen af billedet fejler, fjerner komponenten sig selv – der vises ikke initial, pladsholder eller ødelagt billede.
- Statiske profilbilleder kan bruges via den navngivne eksport `avatarClass(dom, cls, alt?)`. Sæt `background-image: url('./svg/sunset.svg')` på `.Avatar.Sunset` og kald `avatarClass(host, 'Sunset', 'Mira')`. Returneringsværdien er ligeledes en afinmonteringsfunktion.
- Standarddiametren er 40 pixel, og størrelsen justeres ved at sætte `--avatar-size` på beholderen. Kald `unmount()`, når siden forlades.

[Auth](https://webc.site/zh/ui/Auth) bruger den valgfri adresse til profilbilledet i kontolisten. Profilbilledet placeres for enden af kontolinjen. Profilbilledet for konti, der er logget ud af, påføres et gråskala-filter; øvrige kontis profiler beholder deres oprindelige farver.
