# Padajući popis s odabirom jedne opcije koji podržava pretraživanje po nazivu, skraćenici i nadimku

Unesite ključnu riječ za filtriranje opcija, potvrdite tipkama sa strelicama i Enterom ili odaberite mišem ili dodirom. Tipka Esc otkazuje uređivanje i vraća prethodnu opciju. Pri napuštanju polja za unos, potpuno podudaranje automatski se potvrđuje. Za pozicioniranje sloja koristi se [dropPanel](https://webc.site/zh/ui/dropPanel), a za duge popise ponovno se upotrebljava virtualna traka za pomicanje iz [Scroll](https://webc.site/zh/ui/Scroll); visina se nakon filtriranja prilagođava sadržaju.

```js
const city = SelectSearch(form)
city.init('Grad', [['tokyo', 'Tokio'], ['paris', 'Pariz']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Zračna luka', [
  ['pudong', 'Šangaj Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` pričvršćuje se unutar `dom`. Kada korisnik potvrdi novu opciju, poziva se `onChange(value)`. Sloj je zadane širine jednak polju za unos, a kao element poravnanja može se prenijeti i redak kombiniranog obrasca.
- `init(label, item_li, value?)` ažurira oznaku i opcije na mjestu. Svaka stavka ima oblik `[jedinstvena vrijednost, naziv, skraćenica?, popis nadimaka?]`. Sva polja moraju biti nizovi znakova, a popis nadimaka niz nizova znakova. Naziv podržava djelomično podudaranje, dok skraćenica i nadimci podržavaju podudaranje s početkom. Ako je postavljena skraćenica, nakon odabira prikazuje se skraćenica, a naziv se prikazuje iznad nje.
- Ako se `value` izostavi, zadržava se trenutačni odabir; ako je nevažeći, odabire se prva stavka. Prazan popis onemogućuje polje za unos. Pri ažuriranju popisa zadržava se ključna riječ koja se upravo unosi.
- `input` je izvorno polje za unos. `getVal()` vraća potvrđenu vrijednost, a pri praznom popisu vraća prazan niz. `isEditing()` označava postoji li trenutačno nepotvrđeni unos.
- `setVal(value, notify = false)` postavlja opciju, a zadano ne pokreće povratnu funkciju. Vrijednosti koje ne postoje zanemaruju se.
- `unmount()` zatvara sloj te čisti čvorove, slušatelje i pretplate na jezik.
