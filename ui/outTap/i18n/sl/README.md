# Zunanje poslušanje klikov na elementih

Posluša dogodke klikov na strani in sproži povratno funkcijo, ko klik ne doseže notranjosti določenega korenskega vozlišča. Primerno za skrivanje plavajočih oken in spustnih menijev.

## Ključne točke integracije

Predajte korenski vozel, ki ga je treba zaščititi, ter funkcijo `fn(event)`. Kliki v korenskem vozlu in njegovih podvozlih se prezrejo. Ko se prekrivna plast zapre, pokličite vrnjeno funkcijo za odklop; ob ponovnem odprtju jo znova povežite, da se že skrita plast ne bo več odzivala na klike.

## Primer uporabe

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametri in povratne vrednosti

- `root`: mejno vsebnikovo vozlišče; kliki znotraj njega ne sprožijo povratne funkcije
- `fn(event)`: povratna funkcija, ki se sproži ob kliku zunaj območja
- Vrne funkcijo za čiščenje, s katero se odstrani globalno poslušanje klikov
