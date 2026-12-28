# Avatar circular

Executați `webc add Avatar`. Afișați avatarul în lista de conturi sau în profil; imaginea este decupată central într-o formă circulară.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` atașează imaginea și returnează funcția de dezinstalare. Dacă lângă imagine există deja un pseudonim, textul alternativ este omis.
- Dacă nu există o adresă pentru avatar, nu este necesară atașarea. Dacă imaginea nu se încarcă, componenta se elimină automat, fără a afișa prima literă, o imagine de rezervă sau o imagine defectă.
- Pentru avatare statice, puteți utiliza exportul numit `avatarClass(dom, cls, alt?)`. Setați `.Avatar.Sunset` cu `background-image: url('./svg/sunset.svg')`, apoi apelați `avatarClass(host, 'Sunset', 'Mira')`. Valoarea returnată este tot o funcție de dezinstalare.
- Diametrul implicit este de 40 de pixeli; dimensiunea poate fi ajustată prin setarea `--avatar-size` pe container. La părăsirea paginii, apelați `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) utilizează adresele opționale de avatar din lista de conturi. Avatarul este plasat la sfârșitul rândului contului. Avatarul conturilor deconectate este supus unui filtru de nuanțe de gri, în timp ce celelalte conturi își păstrează culorile originale.
