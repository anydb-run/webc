# Globaalse käsukpaneeli otsingukomponent

Ümmargune hägustatud klaasist otsingunupp koos hüpikaknaga filtripaneeliga, toetab kiirklahve `/` ja `Cmd+K`, klaviatuuriga üles-alla valimist ning mobiilseadme pehme klaviatuuri kohanduvat paigutust.

## Kasutusnäide

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Ühe klõpsuga kopeerimise komponent', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parameetrid ja ekspordid

- Vaikeeksport `Search(dom, listGet, pop_dom, onPick)`: paigaldab otsingunupu ja globaalsed kiirklahvid, tagastab `unmount()`
- Nimeeksport `searchOpen(pop_dom, listGet, onPick, onClose)`: avab otsingupaneeli otse ja tagastab sulgemisfunktsiooni
- `listGet`: toetab massiivi või sünkroonset/asünkroonset funktsiooni, mis tagastab loendi `[name, brief, href?]`
