# Padajući odabir za filtriranje kartica prema oznakama

Hidrirajte padajući popis `.TagFilter` koji poslužitelj izravno isporučuje (DOM-struktura `ui/Select`) u interaktivni `Select`. Nakon odabira oznake sakrijte `.TlCard` koje se ne podudaraju s odabranom oznakom unutar opsega te `.TlYear` koji ne sadrži nijednu vidljivu karticu.

## Primjer uporabe

```js
// Opseg izravno isporučen na stranici ili dobiven kloniranjem sadrži .TagFilter i .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvencije

- Čvorovi opcija imaju klasu `.Opt[data-val]`; prazan `data-val` označava sve. `.OptTxt` predstavlja naziv oznake, a `.OptMeta` (opcionalno) prikazuje broj objava.
- Kartice `.TlCard[data-tag]` sadrže slugove oznaka odvojene razmacima.
- Vraća funkciju za uklanjanje; na sadržaj izvučene ladice dobiven kloniranjem možete ponovno pozvati funkciju, pri čemu svaki primjer obavlja neovisno filtriranje.
