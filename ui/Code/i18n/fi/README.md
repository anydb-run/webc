# Vaalea koodiesittelykontaineri ja kopiointi yhdellä napsautuksella

Vaalea, kevyt sävynvaihtelu ja lasimainen tekstuurin koodilohko sekä yksirivinen komentoruutu, joissa on sisäänrakennettu `Copy`-kuvakkeen kopiointipainike.

## Liittämisen avainkohdat

Jos näytetään vain yksi tekstinpätkä, käytä `Code(dom, text)`. Kielimerkinnän ja rivisisäisen muodon voi jättää pois. Kun komento muuttuu, kutsu `setText(next)` suoraan; kopioimisnappi lukee päivitetyn sisällön. Kun koodilohko poistetaan, kutsu `unmount()` siivotaaksesi myös kopioimisinteraktion.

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
- Jos koodinodetta on jo olemassa, käytä nimettyä vientiä `codeCopy(root, code)` lisätäksesi konttaineriin kopioimisnapin. Palautetun siivousfunktion kutsuminen poistaa napin mutta säilyttää alkuperäisen koodin.
