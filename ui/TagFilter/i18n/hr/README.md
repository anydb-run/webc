# Padajući odabir za filtriranje kartica prema oznakama

Hidrirajte padajući popis `.TagFilter` koji poslužitelj izravno isporučuje (DOM-struktura `ui/Select`) u interaktivni `Select`. Nakon odabira oznake sakrijte `.TlCard` koje se ne podudaraju s odabranom oznakom unutar opsega te `.TlYear` koji ne sadrži nijednu vidljivu karticu.

## Ključne točke integracije

U `tagFilter(scope)` proslijedite korijenski čvor koji istodobno sadrži traku za filtriranje i kartice vremenske linije. Filtriranje utječe samo na taj kontejner. Glavnu traku i ladicu povežite po jednom, a pri uništavanju zasebno pozovite odgovarajuće funkcije za čišćenje. Neobavezni drugi parametar određuje početno odabranu vrijednost oznake; ako se izostavi, odabrane su sve.

## Primjer uporabe

```js
// Opseg izravno isporučen na stranici ili dobiven kloniranjem sadrži .TagFilter i .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvencije

- Čvorovi opcija imaju klasu `.Opt[data-val]`; prazan `data-val` označava sve. `.OptTxt` predstavlja naziv oznake, a `.OptMeta` (opcionalno) prikazuje broj objava.
- Kartice `.TlCard[data-tag]` sadrže slugove oznaka odvojene razmacima.
- Vraća funkciju za uklanjanje; na sadržaj izvučene ladice dobiven kloniranjem možete ponovno pozvati funkciju, pri čemu svaki primjer obavlja neovisno filtriranje.
