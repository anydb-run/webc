# Globaali komentovalikon hakuosio

Pyöreä summa lasin hakupainike yhdessä ponnahduvalla suodatuspaneelilla, tukee `/`- ja `Cmd+K`-pikanäppäimiä, päivittää hakulähteen automaattisesti ilman sivun uudelleenlatausta kieltä vaihdettaessa, ylös- ja alas-valintaa näppäimistöllä sekä mobiilinäppäimistön mukautuvaa asettelua.

## Käyttöesimerkki

```js
// Tapa 1: siirrä (lang) => luettelolataaja, data päivittyy automaattisesti ilman sivun uudelleenlatausta kieltä vaihdettaessa
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Tapa 2: $i18n:n avulla uusin latausfunktio lähetetään aktiivisesti (astuu voimaan välittömästi paneelin ollessa auki)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametrit ja vienti

- Oletusvienti `Search(dom, source, pop_dom, onPick)`: liittää hakupainikkeen ja globaalin pikanäppäimen sekä palauttaa `[setList, unmount]`; myös `setList(nextSource)` vastaanottaa latausfunktion
- Nimetty vienti `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: avaa hakupaneelin suoraan ja palauttaa sulkemisfunktion
- `source(lang)`: latausfunktio, joka palauttaa joko listan `[name, brief, href?]` tai Promisen; kutsutaan automaattisesti uudelleen kieltä vaihdettaessa
