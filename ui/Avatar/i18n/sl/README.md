# Okrogle profilne slike

Zaženite `webc add Avatar`. Profilno sliko prikažite na seznamu računov ali v osebnem profilu; slika se obrezuje v krog s centriranjem.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` prikaže sliko in vrne funkcijo za odstranitev. Če je sliki že dodan vzdevek, nadomestno besedilo izpustite.
- Če naslov profilne slike ni podan, prikaz ni potreben. Če se slika ne naloži, komponenta sama odstrani; ne prikaže začetne črke, nadomestne slike ali poškodovane slike.
- Za statične profilne slike lahko uporabite poimenovani izvoz `avatarClass(dom, cls, alt?)`. Za `.Avatar.Sunset` nastavite `background-image: url('./svg/sunset.svg')` in nato pokličite `avatarClass(host, 'Sunset', 'Mira')`. Vrnjena vrednost je prav tako funkcija za odstranitev.
- Privzeti premer je 40 slikovnih pik; velikost prilagodite z nastavitvijo `--avatar-size` na vsebniku. Ob zapustitvi strani pokličite `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) uporablja neobvezne naslove profilnih slik s seznama računov. Profilne slike so na koncu vrstice računa. Profilne slike odjavljenih računov so obdelane s sivim filtrom, pri drugih računih pa ostanejo v prvotnih barvah.
