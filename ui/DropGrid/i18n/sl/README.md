# Samodejno razporejen meni ikon

Izvedite ukaz `webc add DropGrid`. Okrogli gumb s trikotnikom razpre ploščo z ikonami, primerno za orodno vrstico in prijavno pojavnico. Plošča glede na širino vsebnika, razpoložljivost vidnega območja in najdaljšo oznako izbere število vrstic in stolpcev; zadnja vrstica je osredotočena. Če je višina nezadostna, je omogočeno pomikanje.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Več možnosti', ['Kopiraj', 'Deli'])
```

- `DropGrid(dom, item_li, cls?)` razporedi ikone glede na širino `dom`. `cls` je slog sprožilnega gumba, privzeto `BtnC`.
- Vsak element je `[funkcija povratnega klica, razred ikone]`, ikona pa se nastavi prek `.CopyIcon > .Ico`. `init(title, label_li)` sinhronizirano posodobi dostopno ime gumba in besedilo možnosti; že razprta plošča se ponovno izmeri.
- S smermi se premikate med vrsticami ali levo in desno, Enter izvede dejanje, Esc pa ploščo zapre in fokus vrne gumbu. Komponenta ponovno uporablja logiko pozicioniranja in zapiranja iz [DropMenu](https://webc.site/zh/ui/DropMenu). Pred odstranitvijo pokličite `unmount()`.
- Če želite zunaj neposredno prikazati le del gumbov, uporabite [DropBar](https://webc.site/zh/ui/DropBar).
