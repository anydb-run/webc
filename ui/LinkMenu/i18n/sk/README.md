# Menu externých odkazov v hornej lište

Umiestnite platformu pre správu kódu, sociálne účty alebo iné externé odkazy do jedného tlačidla. Každý odkaz sa otvorí v novej karte a adresu možno skopírovať aj cez ponuku pravého tlačidla myši.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` zobrazuje odkazy v zadanom poradí. Každá položka má tvar `[kľúč, adresa]`. Odovzdajte dôveryhodné adresy HTTP alebo HTTPS.
- Prázdny zoznam nezobrazí tlačidlo. Ak je iba jedna položka, kliknutie na ikonu priamo otvorí odkaz. Pri viacerých položkách kliknite na tlačidlo alebo použite šípky hore a dole na rozbalenie menu, potom vyberte položku šípkami a otvorte ju klávesom Enter. Stlačením Esc menu zbalíte a presuniete zameranie späť na tlačidlo.
- `github` a `atomgit` majú predvolené ikony a názvy platforiem. Pre ostatné kľúče sa predvolene zobrazuje ikona retiazky a názov kľúča. Názov kľúča je zároveň názvom CSS triedy odkazu; pomocou `:is(.LinkMenu.bsky, .LinkMenu .bsky)` môžete nastaviť `--link-icon: url('./svg/bsky.svg')`.
- V spätnom volaní `$i18n` môžete zavolať `init(názov menu, zoznam názvov odkazov)` a aktualizovať názvy v pôvodnom poradí, pričom sa zachová zameranie. Ak zoznam názvov vynecháte, použijú sa predvolené názvy. Pri jednom odkaze sa ako názov tlačidla použije prvá položka zoznamu.
- `unmount()` zbalí menu, odstráni uzly aj odpočúvače. Možno ho volať opakovane.
