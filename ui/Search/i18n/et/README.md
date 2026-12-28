# Globaalse käsukpaneeli otsingukomponent

Ümmargune mattklaasist otsingunupp koos hüpikfiltripaneeliga, mis toetab otseteejuhi `/` ja `Cmd+K`, värskendab keele vahetamisel automaatselt ilma lehe taaskäivitamata otsinguandmeallikat, võimaldab klaviatuuriga üles-alla valikut ning kohandub mobiilseadme pehme klaviatuuriga.

## Integreerimise põhipunktid

Paneeli avamine võimaldab kohe sisestada. Komponent laeb korraga nii otsinguloendi mooduli kui ka andmed; laadimise ajal kuvatakse `Load` ning vea korral saab katse korrata. Tulemuse valimisel saab `onPick(item)` kätte täieliku kirje ning rakendus otsustab ise, kuidas navigeerida. Kui soovite paneeli avada ainult üks kord, kutsuge välja `searchOpen` ja salvestage selle tagastatud sulgemisfunktsioon.

## Kasutusnäide

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Kui andmed pärinevad komponendi sõnastikust, saab neid otse sõnastiku tagasisidefunktsioonis algselt seadistada. Keele muutumisel kutsuge `init` uuesti välja; juba avatud paneel värskendab tulemusi uue loendiga, säilitades otsingusõna.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Lehe sulgemisel kutsuge esmalt välja `un_i18n()`, et tühistada väline tellimus, seejärel `unmount()`, et sulgeda paneel ja vabastada otseteed.

## Parameetrid ja ekspordid

- Kutsuge välja `Search(dom, pop_dom, onPick?)`, et kinnitada otsingunupp ja otsetee; funktsioon tagastab `[init, unmount]`. Kasutage `init(sourceGet)` laadimisfunktsiooni määramiseks või vahetamiseks.
- Nimetatud eksport `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: avab otsingupaneeli otse ja tagastab sulgemisfunktsiooni
- `sourceGet(lang, signal)` võtab vastu keele koodi ja valikulise tühistussignaali ning tagastab kirjete massiivi või Promise, mis lahendub selleks massiiviks. Iga kirje on vormis `[name, brief, href?]` – vastavalt nimi, lühikirjeldus ja valikuline link. Tulemuste puudumisel tagastatakse `[]`. Keele vahetamisel, andmeallika muutmisel või paneeli sulgemisel tühistatakse vana signaal; hilinenud tulemused ei asenda uut loendit.
- `onPick(item)` võtab vastu valitud täieliku kirje; tagastusväärtust pole vaja. Komponent sulgeb paneeli kohe pärast selle väljakutsumist.
