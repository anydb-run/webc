# Kruhový avatar

Spustite `webc add Avatar`. Avatar sa zobrazí v zozname účtov alebo v profile; obrázok sa oreže do kruhu podľa stredu.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` namontuje obrázok a vráti funkciu na odmontovanie. Ak je vedľa obrázka už prezývka, alternatívny text sa vynechá.
- Ak nie je uvedená adresa avatara, montovanie nie je potrebné. Ak sa obrázok nepodarí načítať, komponent sa sám odstráni a nezobrazí sa ani počiatočné písmeno, ani zástupný obrázok, ani poškodený obrázok.
- Statické avatary možno použiť cez pomenovaný export `avatarClass(dom, cls, alt?)`. Nastavte pre `.Avatar.Sunset` hodnotu `background-image: url('./svg/sunset.svg')` a zavolajte `avatarClass(host, 'Sunset', 'Mira')`. Vrátená hodnota je rovnako funkcia na odmontovanie.
- Predvolený priemer je 40 pixelov; veľkosť možno upraviť nastavením `--avatar-size` na kontajneri. Pri opusťaní stránky zavolajte `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) používa voliteľnú adresu avatara zo zoznamu účtov. Avatar sa nachádza na konci riadka účtu. Avatar odhláseného účtu sa zobrazuje s filtrom sivých odtieňov, ostatné účty si zachovávajú pôvodné farby.
