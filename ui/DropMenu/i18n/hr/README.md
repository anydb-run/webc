# Izbornik za radnje iz padajućeg popisa

Klikom na gumb s trokutom otvorite radnje. Izbornik se prikazuje na samom vrhu preglednika i može se smjestiti u iskačući prozor ili popis s pomicanjem. Automatski se zatvara klikom izvan izbornika ili pomicanjem popisa.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Više radnji', ['Preimenuj', 'Izradi kopiju'])
```

- `DropMenu` prikladan je za radnje s tekstom. Ikona i tekst pojedinačne stavke centrirani su zajedno. Kod izbornika s više stavki širina se određuje prema najdužem retku, a tekst je poravnat ulijevo.
- Svaka stavka izbornika ima oblik `[povratni_poziv, naziv_klase_stila_ikone?]`. Ako se prenese naziv klase, ikonu je moguće postaviti pomoću `.nazivKlase > .Ico`.
- Treći je parametar naziv klase stila gumba koji pokreće izbornik. `DropMenu` zadanice koristi `BtnIco`.
- U povratnom pozivu `$i18n` pozovite `init(naziv_izbornika, popis_tekstova_stavki)` kako biste promijenili jezik. Gumb i izbornik dijele isto ime za pristupačnost, a pri postavljanju pokazivača ne prikazuje se balončić.
- Pritiskom na tipke sa strelicama prema gore ili dolje otvorite izbornik ili premjestite fokus, pritiskom na Enter izvršite radnju, a pritiskom na Esc zatvorite izbornik i vratite se na gumb koji ga je pokrenuo.
- Pozovite `unmount()` kako biste uklonili komponentu i slušatelje.

## Točke integracije

Najprije navedite funkciju povratnog poziva za svaku stavku, a zatim pomoću `init(trigger, label_li)` postavite nazive gumba i stavki izbornika istim redoslijedom. Pri promjeni samo jezika dovoljno je ponovno postaviti oznake. Pri uklanjanju pozovite `unmount()`.

## Parametri i izvozi

- Zadani izvoz `DropMenu(dom, item_li, cls = 'BtnIco')` vraća `[init, unmount]`. Svaka stavka ima oblik `[pick, iconClass?]`, a `cls` je naziv klase stila gumba koji pokreće izbornik.
- Imenovani izvoz `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` vraća `[init, buttons, unmount]`. `panel_cls` dodaje klasu ploče, `fit(menu, width, height)` prilagođava raspored iskačućeg sloja, a `nextRow(buttons, index, delta)` upravlja pomicanjem strelicama u višerednoj mreži.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` prima već kreirani čvor stavke izbornika i vraća `[init, unmount]`. Nakon odabira izbornik se najprije skriva, a zatim se poziva `onPick(index)`, pri čemu se zadržava izvorno preusmjeravanje poveznice. Izbornici s vanjskim poveznicama mogu se izravno koristiti putem [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Za ploču s ikonama upotrijebite [DropGrid](https://webc.site/zh/ui/DropGrid), za automatsko slaganje gumba [DropBar](https://webc.site/zh/ui/DropBar), a kada je potrebno označiti trenutačnu stavku, upotrijebite [DropChoice](https://webc.site/zh/ui/DropChoice).
