# Preklop ene nastavitve

Kliknite besedilo ali preklopnik oziroma se nanj osredotočite in pritisnite preslednico. Preklopnik uporablja izvorno potrditveno polje ter podpira oddajo obrazca, ponastavitev in upravljanje s tipkovnico.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Že ima profilno sliko')
```

- `Switch(dom, checked, onChange)` je privzeto izklopljen. Ko ga uporabnik preklopi, se po možnosti pokliče `onChange(checked)` in mu se preda logična vrednost.
- `init(text)` nastavi vidno oznako in ime za bralnike zaslona. Funkcijo lahko znova pokličete ob spremembi jezika, pri čemer stanje preklopnika ostane nespremenjeno.
- Stanje lahko preberete ali nastavite s `input.checked`. Dodelitev vrednosti v kodi ne sproži povratnega klica. Preklopnik lahko začasno onemogočite z nastavitvijo `input.disabled = true`.
- Z `unmount()` odstranite vozlišče in poslušalce dogodkov.
