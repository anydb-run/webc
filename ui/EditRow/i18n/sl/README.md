# Urejanje in shranjevanje v izvorni vrstici

Na levi strani so prikazana imena polj in njihove trenutne vrednosti; pri praznih vrednostih se prikaže samo ime polja. S klikom na svinčnik razširite obrazec, s tipko Enter shranite ali s tipko Esc prekličete. Validacijo polj opravi [Input](https://webc.site/zh/ui/Input). Če je oddaja zavrnjena ali pride do napake pri zahtevku, se nad gumbi za ukrepe prikaže obvestilo, osnutek pa se ohrani za ponovni poskus.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Mesto')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Trenutno mesto', 'Vnesite ime mesta')
```

- `EditRow(dom, value, editor, onSaved?, render?)` sprejme trenutno besedilno vrednost in urejevalnik. Privzeto se prikazuje kot navadno besedilo; s funkcijo `render(dom, value)` pa lahko prikažete tudi avatarsko sliko ali drugo vsebino in vrnete neobvezno funkcijo za čiščenje.
- `editor(form, value)` vrne `[prvo polje za vnos, submit, unmount]`. Ob oddaji se pokliče `submit()`; ob uspehu vrne novo prikazano besedilno vrednost, ob zavrnitvi vrne `null`, izjema pa se neposredno sproži. Podprta je asinhrona oddaja, ob neuspehu pa se vneseni podatki ohranijo.
- `init(title, invalid?, action?)` posodobi ime polja, sporočilo o zavrnitvi in namig pri ikoni ter ohrani vsebino, ki se trenutno ureja. Zunanji gumb lahko s klicem `start(button)` prav tako sproži urejanje.
- Po uspehu se pokliče `onSaved(value)`. S klicem `unmount()` se počistita obrazec in prikazana vsebina; shranjevanje, oddano pred poklicem, pa še vedno obvesti klicatelja.

## Samostojna uporaba vrstice za prikaz in obrazca

- `editLine(dom, onEdit, pos?)` vrne vrstico za prikaz. S klicem `init(title, value, action)` posodobite besedilo. Na levi strani je `leading`, kamor je mogoče priklopiti avatarsko sliko, `current` pa prikazuje trenutno vrednost. Svinčnik z [Pop](https://webc.site/zh/ui/Pop) prikaže namige za ukrepe, privzeto na levi strani. Ob kliku na svinčnik se pokliče `onEdit`, ob zapustitvi strani pa `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` v določeno vsebnico priključi obrazec in vrne `[init, unmount]`. S klicem `init(invalid)` nastavite sporočilo o zavrnitvi. Urejevalnik lahko sprejme tretji parameter za gumb za shranjevanje, ki ga pred pripravnostjo vsebine nastavite na `disabled`.
- Če želite spremeniti samo eno kratko besedilno vrstico, lahko neposredno uporabite [InlineEdit](https://webc.site/zh/ui/InlineEdit).
