# Apvalūs profilio paveikslėliai

Paleiskite `webc add Avatar`. Paveikslėlis rodomas paskyrų sąraše arba profilyje ir apkarpytas į apvalią formą pagal centrą.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` prijungia paveikslėlį ir grąžina atjungimo funkciją. Jei šalia paveikslėlio jau rodomas slapyvardis, alternatyvus tekstas nepridedamas.
- Jei profilio paveikslėlio nuoroda nenurodyta, prijungti nereikia. Nepavykus įkelti paveikslėlio, komponentas pašalinamas automatiškai – nerodomi nei pradinis raidės simbolis, nei užpildas, nei sugedusio paveikslėlio piktograma.
- Statiniam profilio paveikslėliui galima naudoti pavadinimu eksportuojamą funkciją `avatarClass(dom, cls, alt?)`. Nustatykite `.Avatar.Sunset` stilių `background-image: url('./svg/sunset.svg')` ir iškvieskite `avatarClass(host, 'Sunset', 'Mira')`. Grąžinama taip pat atjungimo funkcija.
- Numatytasis skersmuo yra 40 pikselių. Dydis keičiamas konteineryje nustatant `--avatar-size`. Išėjus iš puslapio iškvieskite `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) naudoja pasirenkamą paskyrų sąrašo profilio paveikslėlio nuorodą. Paveikslėlis rodomas paskyros eilutės gale. Išsijungusios paskyros profilio paveikslėliui taikomas pilkų atspalvių filtras, o kitų paskyrų paveikslėliai paliekami spalvoti.
