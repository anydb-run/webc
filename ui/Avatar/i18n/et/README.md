# Ringikujuline profiilipilt

Käivitage `webc add Avatar`. Kontode loendis või isiklikus profiilis kuvatakse profiilipilti, pilt kärbitakse keskosast ringikujuliseks.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` kinnitab pildi ja tagastab desinstallimise funktsiooni. Kui pildi kõrval on juba hüüdnimi, jääb alternatiivtekst välja.
- Kui profiilipildi aadress puudub, pole vaja midagi kinnitada. Pildi laadimise ebaõnnestumise korral eemaldab komponent end ise, ilma et kuvataks esitäht, asemikupilt või rikutud pilt.
- Staatiliste profiilipiltide jaoks on saadaval nimetatud väljund `avatarClass(dom, cls, alt?)`. Määrake klassile `.Avatar.Sunset` väärtus `background-image: url('./svg/sunset.svg')` ja kutsuge seejärel funktsiooni `avatarClass(host, 'Sunset', 'Mira')`. Ka see tagastab desinstallimise funktsiooni.
- Vaikedioomeeter on 40 pikslit. Suurust saab muuta konteinerile omaduse `--avatar-size` määramisega. Lehelt lahkumisel kutsuge funktsiooni `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) kasutab kontode loendis valikulisi profiilipiltide aadresse. Profiilipilt asub konto rea lõpus. Välja logitud konto profiilipildil rakendatakse halltooni filtri, teiste kontode profiilipildid säilitavad aga oma algvärvid.
