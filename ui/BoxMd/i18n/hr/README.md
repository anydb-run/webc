# Čitanje Markdowna u skočnom prozoru

Pokrenite `webc add BoxMd` za prikaz korisničkih uvjeta, dokumentacije za pomoć i stranica s uputama. Prilikom poziva proslijedite adresu Markdown datoteke.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` ponovno koristi [Box](https://webc.site/zh/ui/Box) i [Md](https://webc.site/zh/ui/Md). Zadašno se montira na korijenski čvor stranice, a pri zatvaranju vraća prethodno fokusirani element. `await BoxMd(url)` vraća `false`. Skočni prozor služi samo za čitanje, a njegovo zatvaranje ne šalje evidenciju o prihvaćanju.

- Komponenta zahtijeva adresu dokumenta metodom `GET`, a ako poslužitelj uspije, izravno vraća Markdown tekst. Komponenta čita tijelo odgovora putem `Response.text()`, a u slučaju mrežne pogreške ili odgovora koji nije 2xx prikazuje gumb za ponovni pokušaj.
- `$LANG` u adresi zamjenjuje se trenutačnim jezikom, primjerice `/legal/zh/terms.md`. Pri promjeni jezika unutar skočnog prozora sadržaj se ponovno učitava, a stari zahtjev prekida.
- Naslov prve razine iz prve retka dokumenta prikazuje se iznad glavnog teksta. Relativne poveznice i slike temelje se na mjestu dokumenta u strukturi.
- Skočni prozor zauzima najviše 76 % visine vidljivog područja, a područje za pomicanje glavnog teksta najviše 68 %. Kratki dokumenti skupljaju se prema sadržaju, dok se dugi dokumenti pomiču putem virtualne trake za pomicanje iz komponente [Scroll](https://webc.site/zh/ui/Scroll), uz podršku za povlačenje, kotačić i dodir.
- Odmah pri otvaranju skočnog prozora prikazuje se [Load](https://webc.site/zh/ui/Load), istodobno se zahtijeva dokument te po potrebi učitavaju komponente za prikaz i pomicanje. U slučaju neuspjelog učitavanja moguće je ponoviti pokušaj. Pritisak na `Esc` zatvara samo najviši skočni prozor. Za ručno zatvaranje upotrijebite izvoz s imenom `mdDialog(url, dom?)`, koji vraća `[result, close]`. Pozivom `close()` zatvara se skočni prozor, a `await result` čeka njegovo završavanje.
