# Festande sidestolpe som justerer posisjon og høgde i takt med toppnavigasjonen

Legg til `.DocRail` på sidestolpen, slik at han blir plassert ved sida av hovudteksten. Ved rulling av sida held sidestolpen seg under navigasjonen, og ved for langt innhald kan han rullast einskildt.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` styrer posisjonen for den faste toppkanten, standardverdi er 82px.
- `--rail-gap` styrer nedre fel, standardverdi er 20px. Den maksimale høgda blir redusert med desse to avstandane frå `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) og [Timeline](https://webc.site/zh/ui/Timeline) inneheld allereie stil for sidestolpen. Opplegg med fleire kolonnar kan brukast i kombinasjon med [DocGrid](https://webc.site/zh/ui/DocGrid).
