# Rond profielbeeld

Voer `webc add Avatar` uit. Toon het profielbeeld in de accountlijst of het profiel; de afbeelding wordt van het centrum bijgesneden tot een cirkel.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` koppelt de afbeelding en geeft een ontkoppelingsfunctie terug. Als er al een bijnaam naast de afbeelding staat, wordt de alternatieve tekst weggelaten.
- Als er geen afbeeldingsadres is, hoeft er niets gekoppeld te worden. Als het laden van de afbeelding mislukt, verwijdert de component zichzelf zonder het eerste letterteken, een placeholder-afbeelding of een beschadigde afbeelding weer te geven.
- Voor statische profielbeelden is de benoemde export `avatarClass(dom, cls, alt?)` beschikbaar. Stel `background-image: url('./svg/sunset.svg')` in voor `.Avatar.Sunset` en roep `avatarClass(host, 'Sunset', 'Mira')` aan. Ook hier wordt een ontkoppelingsfunctie geretourneerd.
- De standaarddiameter is 40 pixels. De grootte kan worden aangepast door `--avatar-size` op de container in te stellen. Roep `unmount()` aan bij het verlaten van de pagina.

[Auth](https://webc.site/zh/ui/Auth) maakt gebruik van het optionele profielbeeldadres uit de accountlijst. Het profielbeeld staat aan het einde van de accountregel. Profielbeelden van uitgelogde accounts krijgen een grijstintenfilter; andere accounts behouden hun oorspronkelijke kleuren.
