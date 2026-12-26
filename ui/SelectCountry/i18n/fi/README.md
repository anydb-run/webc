# Maiden tai alueiden valintaruutu, jossa on hakuominaisuus

Avaa luettelo ja valitse suoraan tai syötä nykyisen kielen mukainen nimi, englanninkielinen nimi, kahden merkin aluekoodi tai puhelinaluekoodi suodattamista varten. Vahvista nuolinäppäimillä ja Enterillä ja peruuta Esc-näppäimellä. Syöttökentässä näkyy paikallistettu nimi, ja takaisinkutsu palauttaa vakaan kahden merkin aluekoodin.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` päättelee oletusarvoisesti alkuperäisen alueen käyttöliittymän nykyisen kielen perusteella. Kieltä vaihdettaessa valitut vaihtoehdot ja parhaillaan syötetty hakusana säilyvät.
- `input` on natiivi syöttökenttä. `getVal()` palauttaa vahvistetun aluekoodin. `isEditing()` kertoo, onko haku käynnissä.
- `setVal(code, notify = false)` päivittää valintaa eikä oletusarvoisesti käynnistä takaisinkutsua. `unmount()` siivoaa solmun, kuuntelijat ja kielitilauksen.
- Valitsin käyttää uudelleen [SelectSearch](https://webc.site/zh/ui/SelectSearch) -komponentin näppäimistötoimintoja ja virtuaalista vierityspalkkia. Se jakaa [country](https://webc.site/zh/ui/country) -datan [InputPhone](https://webc.site/zh/ui/InputPhone) -komponentin kanssa. Kukin alue näytetään vain kerran, ja samaa puhelinaluekoodia käyttävät alueet voidaan valita erikseen.
