# Datum, mjesec i godinu možete ručno unijeti ili odabrati iz kalendara

Odaberite željenu preciznost. Za datum polaska upotrijebite `InputDate`, za mjesec obračuna `InputMonth`, a za godinu diplomiranja `InputYear`. Mjesec i godina ne dopunjuju se izmišljenim danom ili mjesecom.

```js
const departure = InputDate(form)
departure.init('Datum polaska')
```

## Unos i odabir

- Unesite `20280229`, `2028/2/29` ili `2028-2-29`. Nakon pritiska na Enter ili napuštanja polja za unos, prikaz se ujednačava na `2028-02-29`. Nevaljani datumi ostaju nepromijenjeni uz obavijest, a pritiskom na Esc vraća se posljednja valjana vrijednost.
- Kliknite na kalendar s desne strane ili pritisnite ↓ u polju za unos da se otvori. Klikom na godinu ili mjesec na vrhu možete odmah skočiti na željeni period, a tipkama lijevo i desno prelazite stranice. Svaki tjedan počinje ponedjeljkom.
- Strelicama se krećete po danima u kalendaru, Page Up i Page Down mijenjaju stranicu, a Enter ili razmaknica potvrđuju odabir. Pritiskom na Esc zatvarate kalendar; tijekom pregleda odabrana vrijednost se ne mijenja.
- Na dnu možete izbrisati unos ili odabrati današnji datum, tekući mjesec ili tekuću godinu prema lokalnom datumu uređaja.

## Preciznost i vraćene vrijednosti

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mjesec obračuna')
bill.setVal('2026-06')
graduation.init('Godina diplomiranja')
graduation.setVal('2024')
```

- Isti modul zadano izvozi `InputDate`, a imenovano izvozi `InputMonth` i `InputYear`. Sva tri ulaza primaju kontejner za montažu i opcionalni `onChange(value)`.
- Vrijednosti su redom `YYYY-MM-DD`, `YYYY-MM` i `YYYY`, a raspon godina iznosi od 0001 do 9999. Nakon brisanja vrijednost je `''`. Obavijest se šalje samo kada se promijeni valjana vrijednost koju je korisnik poslao.
- `init(label)` ažurira plutajuću oznaku. Pri promjeni jezika možete ga ponovno pozvati, a pritom se zadržavaju unos, odabir i položaj pregleda.
- `setVal(text, notify = false)` upisuje vrijednost i uređuje format. Uspjeh vraća `true`, a nevaljan unos `false` uz očuvanje prethodne vrijednosti. Ako se prenese `true`, obavijest se šalje pri promjeni vrijednosti.
- `getVal()` vraća posljednju valjanu vrijednost koju je korisnik poslao. `input` je izvorni input element i podržava postavljanje `name`, `required` i `disabled`. Neotpravljenu izvornu vrijednost pročitajte pomoću `input.value`.
- `unmount()` zatvara kalendar te uklanja čvorove i slušatelje događaja.
