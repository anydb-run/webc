# Vaalea koodiesittelykontaineri ja kopiointi yhdellä napsautuksella

Vaalea, kevyt sävynvaihtelu ja lasimainen tekstuurin koodilohko sekä yksirivinen komentoruutu, joissa on sisäänrakennettu `Copy`-kuvakkeen kopiointipainike.

## Käyttöesimerkki

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametrit ja palautusarvot

- `dom`: isäntäsolmu, johon komponentti liitetään
- `text`：Alkuperäinen koodimerkkijono, jota päivitetään myöhemmin paikallaan `setText(text)`-kutsulla
- `lang`: valinnainen kielitunniste
- `inline`: määrittää, käytetäänkö kompaktia yksirivistä komentotilaa; oletusarvo on `false`
- Palauttaa `[setText, unmount]`: sisältöä päivittävän funktion ja purkamiseen sekä siivoukseen tarkoitetun funktion
