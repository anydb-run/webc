# Globaalse käsukpaneeli otsingukomponent

Ümmargune mattklaasist otsingunupp koos hüpikfiltripaneeliga, mis toetab otseteejuhi `/` ja `Cmd+K`, värskendab keele vahetamisel automaatselt ilma lehe taaskäivitamata otsinguandmeallikat, võimaldab klaviatuuriga üles-alla valikut ning kohandub mobiilseadme pehme klaviatuuriga.

## Kasutusnäide

```js
// Viis 1: edasta (lang) => loendilaadija, et keele vahetamisel andmed automaatselt ilma taaskäivitamata värskendada
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Viis 2: koos $i18n-iga aktiivselt uusima laadimisfunktsiooni edastamine (paneeli avamise ajal kehtib kohe)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parameetrid ja ekspordid

- Vaikimisi eksport `Search(dom, source, pop_dom, onPick)`: kinnitab otsingunupu ja globaalsed otseteed, tagastab `[setList, unmount]`; `setList(nextSource)` võtab samuti vastu laadimisfunktsiooni
- Nimetatud eksport `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: avab otsingupaneeli otse ja tagastab sulgemisfunktsiooni
- `source(lang)`: laadimisfunktsioon, mis tagastab `[name, brief, href?]` loendi või Promise'i; keele vahetamisel kutsutakse automaatselt uuesti
