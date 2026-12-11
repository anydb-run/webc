# Modaali-ponnahdusikkuna (tukee peitettä, sulkemispainiketta ja Esc-sulkemista)

Keskitetty summa modaaliponnahdusikkuna, joka tukee mukautettua korttisisältöä, peitteen napsautusta ja `Esc`-pikanäppäimellä sulkemista.

## Käyttöesimerkki

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vihjeen sisältö')
  $add(card, title)
  return () => {}
})
```

## Parametrien kuvaus

- `render(card, boxClose)`: liittää ponnahdusikkunan sisällön ja voi palauttaa siivousfunktion
- `dom`: liitännän kohdekonteneri, oletuksena käytetään `$root()`
- `cls`: perussolmukkeen `.Box`-luokkaan lisättävä lisäluokka (esim. `Wide` leveä ponnahdusikkuna)
- `onClose`: ponnahdusikkunan sulkemisen jälkeen kutsuttava ilmoituskutsu
- `closable`: Määrittää, sallitaanko sulkeminen peitteen napsautuksella, sulkemispainikkeella tai `Esc`-pikanäppäimellä. Oletusarvo on `true`
