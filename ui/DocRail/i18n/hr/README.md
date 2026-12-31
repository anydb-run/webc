# Viseća bočna traka koja prilagođava položaj i visinu prema gornjoj navigaciji

Bočnoj traci dodajte `.DocRail` te je postavite pored glavnog sadržaja. Tijekom pomicanja stranice bočna traka ostaje ispod navigacije, a ako je sadržaj predug, može se pomicati zasebno.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Za navigaciju dokumentom, sadržaj članka i vremensku liniju bloga koristite popise s pomicanjem [Scroll](https://webc.site/zh/ui/Scroll), pri čemu naslovi i trake za filtriranje ostaju na vrhu. Kada popis premašuje dostupnu visinu, pomicanjem ili pomicanjem pokazivača na područje klizača postat će vidljiva traka za pomicanje. Pri prelasku na drugi članak trenutačno odabrani stavak automatski se pomiče u vidljivo područje.
- `--nav-top` kontrolira položaj pričvršćivanja, s uobičajeno predviđenih 82 px prostora.
- `--rail-gap` kontrolira donji razmak, s uobičajeno predviđenih 20 px prostora. Maksimalna visina određuje se oduzimanjem tih dviju udaljenosti od `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) i [Timeline](https://webc.site/zh/ui/Timeline) već uključuju stilove bočne trake. Višestupčane rasporede možete kombinirati s [DocGrid](https://webc.site/zh/ui/DocGrid).
