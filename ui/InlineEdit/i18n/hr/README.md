# Uređivanje jednog retka na licu mjesta

Primjereno za kratke tekstove poput korisničkog imena ili nadimka. Kliknite na olovku ili dvaput kliknite na trenutnu vrijednost, a polje za unos zamijenit će prikazani redak i označiti izvorni tekst. Pritisnite Enter ili kliknite na kvačicu za spremanje, a Esc ili križić za odustajanje. Gubitak fokusa zadržat će nacrt.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('korisničko ime', 'Ovo korisničko ime već je zauzeto')
```

- `rename(value)` prima tekst bez početnih i završnih razmaka. Uspješno spremanje vraća `1`, odbijanje vraća `0`, a mrežna pogreška odmah baca iznimku. Podržano je asinkrono vraćanje.
- Prazan sadržaj nije moguće poslati. Ako se sadržaj nije promijenio, unos se odmah sklapa. Neuspjelo spremanje zadržava unos, nakon izmjene možete ponovno pokušati. Opcionalna funkcija `onSaved(value)` poziva se samo ako je stvarna izmjena uspješno dovršena.
- Posljednji parametar označava izvorni `autocomplete` polja za unos, zadano je `off`.
- `init(title, invalid?)` ažurira oznaku i poruku o odbijanju. Pri promjeni jezika može se ponovno pozvati, pri čemu se trenutni unos ne mijenja.
- Izvana dostupna tipka može pozvati `start()` za pokretanje uređivanja. Pri napuštanju stranice pozovite `unmount()`.

Za zajedničko slanje više polja za unos možete upotrijebiti `editForm` iz [EditRow](https://webc.site/zh/ui/EditRow) kako biste postavili obrazac na zasebnoj stranici.
