# Apaļas profila attēlas

Palaidiet `webc add Avatar`. Profila attēlu var parādīt kontu sarakstā vai personīgajā profilā; attēls tiek apgriezts centrā, veidojot apli.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` piesaista attēlu un atgriež atinstalēšanas funkciju. Ja blakus attēlam jau ir norādīts segvārds, aizstājtekstu var izlaist.
- Ja profila attēla adrese nav norādīta, piesaistīšana nav vajadzīga. Ja attēla ielāde neizdodas, komponents tiek automātiski noņemts — netiek parādīts ne pirmais burts, ne aizstājējsattēls, ne bojāta attēla ikona.
- Statiskas profila attēlas var izmantot, izmantojot nosaukto eksportu `avatarClass(dom, cls, alt?)`. Iestatiet `.Avatar.Sunset` stilu `background-image: url('./svg/sunset.svg')` un izsauceiet `avatarClass(host, 'Sunset', 'Mira')`. Atgriezmā vērtība arī šajā gadījumā ir atinstalēšanas funkcija.
- Standarta diametrs ir 40 pikseļi; konteinera izmēru var pielāgot, iestatot `--avatar-size`. Pārlaižot lapu, izsauceiet `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) izmanto izvēles profila attēla adresi no kontu saraksta. Profila attēls atrodas kontu rindas beigās. Izrakstīto kontu profila attēliem tiek piemēots pelēktoņu filtrs, bet pārējo kontu attēliem saglabā sākotnējās krāsas.
