# Pyöreät profiilikuvat

Suorita `webc add Avatar`. Näytä profiilikuvat tililistan tai profiilin yhteydessä; kuvat rajataan keskeltä pyöreiksi.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` liittää kuvan ja palauttaa purkutoiminnon. Jos kuvan vieressä on jo käyttäjänimi, vaihtoehtoinen teksti jätetään pois.
- Jos profiilikuvan osoitetta ei ole, mitään ei tarvitse liittää. Jos kuva ei lataudu, komponentti poistuu itsestään eikä näytä alkukirjainta, sijaiskuvaa tai rikkoutunutta kuvaa.
- Staattisia profiilikuvia voidaan viedä nimetyllä tavalla `avatarClass(dom, cls, alt?)`. Määritä luokalle `.Avatar.Sunset` tyyli `background-image: url('./svg/sunset.svg')` ja kutsu `avatarClass(host, 'Sunset', 'Mira')`. Myös tässä palautetaan purkutoiminto.
- Oletushalkaisija on 40 pikseliä. Koon voi säätää asettamalla alustalle `--avatar-size`. Kun sivulta poistutaan, kutsu `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) käyttää tililistan valinnaista profiilikuvan osoitetta. Profiilikuvat sijaitsevat tilirivin lopussa. Uloskirjautuneiden tilien profiilikuvat suodatetaan harmaasävyiseksi, muiden tilien värit säilyvät ennallaan.
