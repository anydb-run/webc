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

// Viis 2: kasuta koos $i18n-iga, et aktiivselt edastada uusimat loendit (kehtib kohe, kui paneel on avatud)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parameetrid ja ekspordid

- Vaikeeksport `Search(dom, source, pop_dom, onPick)`: kinnitab otsingunupu ja globaalsed otseteed ning tagastab `[setList, unmount]`
- Nimetatud eksport `searchOpen(pop_dom, source, onPick, onClose)`: avab otsingupaneeli otse ning tagastab sulgemisfunktsiooni
- `source`: toetab `[name, brief, href?]` loendimaatriksit või dünaamilise laadimise funktsiooni `(lang) => list | Promise<list>`
