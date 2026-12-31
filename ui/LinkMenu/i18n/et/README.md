# Ülemise riba välislinkide menüü

Asetage koodihoidla platvormi, sotsiaalmeediakanali või muu välislingi ühte nuppu. Iga link avaneb uues vahekaardis ning aadressi saab kopeerida ka brauseri paremklahvi menüüst.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` kuvab lingid sisestatud järjekorras. Iga kirje on vormis `[võtmenimi, aadress]`. Palun sisestage usaldusväärne HTTP- või HTTPS-aadress.
- Tühima nuppu ei kuvata. Kui on ainult üks link, avaneb see ikoonile klõpsates otse. Mitme lingi korral avage menüü nupule klõpsates või suunavõtmete abil, valige suunavõtmetega ja avage Enteri vajutamisega. Vajutage Esc, et menüü sulgeda ja fookus tagasi nupule viia.
- `github` ja `atomgit` kasutavad automaatselt platvormi ikooni ja nime. Teiste võtmete puhul kuvatakse vaikimisi aheliku ikoon ja võtmenimi. Võtmenimi on ka lingi CSS-i klassinimi; selle abil saab valikuga `:is(.LinkMenu.bsky, .LinkMenu .bsky)` määrata `--link-icon: url('./svg/bsky.svg')`.
- `$i18n` tagastuskäivitajas saab kutsuda funktsiooni `init(menüü nimi, linkide nimede loend)`, et uuendada nimed algse järjekorra järgi ja säilitada fookus. Nimede loendi puudumisel kasutatakse vaikimisi nimesid. Ühe lingi korral kasutatakse nupuna nimeks loendi esimest kirjet.
- `unmount()` sulgeb menüü, eemaldab sõlmed ja kuulajad. Seda saab kutsuda korduvalt.
