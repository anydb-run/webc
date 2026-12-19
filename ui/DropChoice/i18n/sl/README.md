# Enojna puščična spustna menijska možnost

Izvedite `webc add DropChoice`. Primerno za preklop med eno možnostjo ob fiksnem naslovu. Trenutna možnost je označena z modrim besedilom in puščico SVG na levi; ob ponovnem odprtju se fokus vrne na trenutno možnost.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Prijava z mobilno napravo', ['Prijava z geslom', 'Prijava s SMS-kodo'], 0)
```

- `DropChoice(dom, pick_li, cls?)` zaporedoma sprejema povratne klice za možnosti; privzeti slog sprožilnega gumba je `BtnIco`.
- `init(title, label_li, index?)` nastavi ime za bralnike zaslona, besedilo možnosti in indeks izbrane možnosti (indeksiranje od nič). Ob prvem vklopu je privzeto izbrana prva možnost. Ob spremembi jezika izpustite indeks, da ohranite izbiro.
- Po izbiri se meni zapre in se izvede ustrezni povratni klic. S puščicama gor in dol premikate fokus, z Esc izbiro prekličete. `unmount()` odstrani gumb, ploščo in poslušalce.
- Za enkratno izvedbo uporabite [DropMenu](https://webc.site/zh/ui/DropMenu), za mrežo ikon pa [DropGrid](https://webc.site/zh/ui/DropGrid).
