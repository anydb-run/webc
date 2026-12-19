# Okrugli avatari

Pokrenite `webc add Avatar`. Avatar se prikazuje na popisu računa ili u osobnom profilu, a slika se središno orezuje u krug.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` montira sliku i vraća funkciju odmontiranja. Ako se uz sliku već nalazi nadimak, zamjenski tekst se izostavlja.
- Ako adresa avatara nije navedena, montaža nije potrebna. Ako učitavanje slike ne uspije, komponenta se automatski uklanja, a ne prikazuju se ni početno slovo, ni privremena slika ni slika s pogreškom.
- Za statične avatare koristi se nazivani izvoz `avatarClass(dom, cls, alt?)`. Postavite `background-image: url('./svg/sunset.svg')` na `.Avatar.Sunset`, a zatim pozovite `avatarClass(host, 'Sunset', 'Mira')`. Vraćena vrijednost također je funkcija za uklanjanje.
- Zadani promjer iznosi 40 piksela; veličinu možete prilagoditi postavljanjem `--avatar-size` na kontejneru. Pri napuštanju stranice pozovite `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) koristi opcionalnu adresu avatara iz popisa računa. Avatar se nalazi na kraju retka računa. Avatar odjavljenog računa koristi filter sivih tonova, a ostali računi zadržavaju izvorne boje.
