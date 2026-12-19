# Uredi i spremi na postojećem retku

Na lijevoj strani prikazuju se naziv polja i trenutačna vrijednost, a za prazne vrijednosti prikazuje se samo naziv polja. Klikom na olovku otvara se obrazac, prečacem Enter sprema se, a Esc opoziva. Validaciju polja rješava [Input](https://webc.site/zh/ui/Input). Ako je prijenos odbijen ili dođe do pogreške u zahtjevu, iznad gumba za radnju prikazuje se obavijest, a nacrt se zadržava radi ponovnog pokušaja.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Grad')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Trenutačni grad', 'Unesite naziv grada')
```

- `EditRow(dom, value, editor, onSaved?, render?)` prima trenutačni niz znakova i uređivač. Zadano se prikazuje kao tekst, ali putem `render(dom, value)` mogu se prikazati i avatari i drugi sadržaji; vraća se i opcionalna funkcija za čišćenje.
- `editor(form, value)` vraća `[prvo polje za unos, submit, unmount]`. Pri prijenosu poziva se `submit()`; u slučaju uspjeha vraća novi niz znakova za prikaz, pri odbijanju vraća `null`, a kod iznimke izbacuje pogrešku. Podržan je asinkroni prijenos, a nakon neuspjeha unos se zadržava.
- `init(title, invalid?, action?)` ažurira naziv polja, poruku o odbijanju i ikonu s obaviješću, uz zadržavanje sadržaja koji se trenutačno uređuje. Vanjski gumb također može pozvati `start(button)` za pokretanje uređivanja.
- Nakon uspjeha poziva se `onSaved(value)`. Pozivom `unmount()` čiste se obrazac i sadržaj za prikaz, ali se obavijest o već predanom spremanju i dalje šalje pozivatelju.

## Samostalno korištenje retka za prikaz i obrasca

- `editLine(dom, onEdit, pos?)` vraća redak za prikaz. Pozivom `init(title, value, action)` ažuriraju se tekstovi. U `leading` na lijevoj strani može se učitati avatar, a `current` prikazuje trenutačnu vrijednost. Olovka pomoću [Pop](https://webc.site/zh/ui/Pop) prikazuje obavijesti o radnjama, a zadano je položena s lijeve strane. Klikom na olovku poziva se `onEdit`, a napuštanjem stranice poziva se `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` ugrađuje obrazac u navedeni kontejner i vraća `[init, unmount]`. Pozivom `init(invalid)` postavlja se poruka o odbijanju. Uređivač prima i treći parametar – gumb za spremanje – kojem se prije nego što sadržaj bude spreman može postaviti `disabled`.
- Kada se mijenja samo jedan kratki tekstualni redak, možete izravno upotrijebiti [InlineEdit](https://webc.site/zh/ui/InlineEdit).
