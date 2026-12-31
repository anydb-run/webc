# Automatski raspoređeni izbornik s ikonama

Pokrenite `webc add DropGrid`. Okrugli gumb s trokutom otvara panel s ikonama, prikladan za trake s alatima i prozore za prijavu. Panel odabire broj redova i stupaca prema širini spremnika, preostalom prostoru vidljivog područja i najdužoj oznaci; posljednji redak centriran je. Ako visine nije dovoljno, panel se može pomicati.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Više radnji', ['Kopiraj', 'Podijeli'])
```

- `DropGrid(dom, item_li, cls?)` raspoređuje ikone prema širini `dom`. `cls` je stil gumba koji otvara panel; zadano je `BtnC`.
- Svaki stavak je `[povratna funkcija, naziv klase ikone]`, a ikona se postavlja putem `.CopyIcon > .Ico`. `init(title, label_li)` sinkronizirano ažurira naziv gumba za čitače zaslona i tekst opcija; već otvoreni panel ponovno se izmjeri.
- Tipkama smjera prelazite iz reda u red ili se pomicate lijevo-desno, Enter izvršava radnju, Esc zatvara panel i vraća fokus gumbu. Komponenta ponovno koristi logiku pozicioniranja i zatvaranja iz [DropMenu](https://webc.site/zh/ui/DropMenu). Prije uklanjanja pozovite `unmount()`.
- Ako želite izravno prikazati dio gumba izvan panela, upotrijebite [DropBar](https://webc.site/zh/ui/DropBar).
