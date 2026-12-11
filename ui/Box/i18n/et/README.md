# Modaalne hüpikaken (toetab varjutust, sulgemisnuppu ja Esc-klahviga sulgemist)

Keskendatud hägustatud klaasist modaalne kihistus, mis toetab kohandatavat kaardisisu, maski klõpsamist ja `Esc`-kiirklahviga sulgemist.

## Kasutusnäide

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Viite sisu')
  $add(card, title)
  return () => {}
})
```

## Parameetrite kirjeldus

- `render(card, boxClose)`：paigaldab pop-up’i sisu ja võib tagastada puhastamise sulgemisfunktsiooni
- `dom`：sihtkonteiner, kuhu paigaldada; vaikimisi kasutatakse `$root()`
- `cls`：lisaklass, mis lisatakse juur sõlmele `.Box` (nt `Wide` lai pop-up)
- `onClose`：teavituskutseline funktsioon pärast pop-up’i sulgemist
- `closable`: kas lubada sulgemine maski, sulgemisnupu ja `Esc`-klahviga; vaikimisi `true`
