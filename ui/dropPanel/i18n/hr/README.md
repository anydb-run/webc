# Proširi plutajući panel u blizini gumba za aktivaciju i upravljaj trenutkom zatvaranja

Dostupno za ponovnu uporabu u Selectu, SelectSearchu, DropMenuu i InputDateu. Zajedno s Lg-ovim stilom LgPanel usklađuje rubove, zaobljene kutove, pozadinu i sjene. Plutajući panel koristi najvišu razinu preglednika kako se ne bi odsjekao unutar skrolabilnog kontejnera. Pozivatelj je odgovoran za sadržaj, ulogu, događaj aktivacije i fokus nakon otvaranja.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` obuhvaća gumb za aktivaciju `trigger` i plutajući panel `menu`. Četvrtim parametrom može se zadati element za pozicioniranje; zadano je da se koristi gumb.
- Peti parametar `fit(menu, width, height)` omogućuje prilagodbu veličine mreže prema širini vanjskog retka i raspoloživoj visini, s prednošću za prikaz iznad.
- `isOpen()` upituje stanje. Atribut `aria-expanded` na aktivnom elementu označava je li panel proširen, a za stiliziranje plutajućeg panela može se koristiti selektor `:popover-open`. `position()` ponovno pozicionira panel nakon promjene sadržaja.
- `close()` skriva panel, a `dismiss()` istodobno vraća fokus gumbu. Pritisak tipke Esc ekvivalentan je `dismiss()`. Panel se skriva klikom izvan njega, gubitkom fokusa, skrolanjem vanjskog kontejnera ili promjenom veličine prozora.
- `unmount()` skriva panel i briše slušatelje događaja, a čvor uklanja pozivatelj.
