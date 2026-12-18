# Rundt profilbilete

Kjør `webc add Avatar`. Profilbiletet visast i kontolisten eller i profilen, og biletet blir sentrumsklippa til ein sirkel.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` monterar biletet og returnerer ein unmonteringsfunksjon. Dersom det allereie står eit kallenamn ved biletet, utelèt ein alternativteksten.
- Når det ikkje finst noko adresse for profilbiletet, treng det ikkje monterast. Dersom biletet ikkje kan lastast, fjernar komponenten seg sjølv – utan initial, plasshaldar eller øydelagt bilete.
- Statiske profilbilete finst som namngiven eksport: `avatarClass(dom, cls, alt?)`. Sett `background-image: url('./svg/sunset.svg')` på `.Avatar.Sunset` og kall `avatarClass(host, 'Sunset', 'Mira')`. Returverdien er òg ein unmonteringsfunksjon.
- Standarddiameteren er 40 pikslar. Storleiken kan justerast ved å setje `--avatar-size` på behaldaren. Når ein forlèt siden, skal ein kalle `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) bruker den valfrie profilbiletadressen i kontolisten. Profilbiletet står i slutten av kontolinja. Profilbilet for utlogga kontar blir filtrert i gråtonar, medan andre kontar beheld opphavsfargane.
