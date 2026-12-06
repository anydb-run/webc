# Modalno pojavno okno (podpira prekrivno plast, gumb za zaprtje in zaprtje s tipko Esc)

Osredotočen modalni okvir z učinkom matiranega stekla, ki podpira prilagodljivo vsebino kartice, zaprtje ob kliku na prekrivno plast ali s tipko `Esc`.

## Primer uporabe

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vsebina opomnika')
  $add(card, title)
  return () => {}
})
```

## Opis parametrov

- render(card, boxClose): prilepi vsebino pojavnega okna in lahko vrne zapiralno zaporko
- `dom`: ciljni vsebnik za priklop, privzeto se uporablja `$root()`
- `cls`: Dodatno razredno ime, ki se doda korenskemu vozlišču `.Box` (npr. `Wide` za široko pojavno okno)
- Obvestilni povratni klic po zaprtju pojavnega okna
- `closable`: Določi, ali so dovoljena zaprtja s prekrivno plastjo, gumbom za zaprtje in s tipko `Esc`; privzeto `true`
