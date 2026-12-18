# Liukuva etiketti – nestemäisen lasin syöttökenttä

Puhtaalla CSS:llä toteutettu liukuva etikettisyöttökenttä: kun kenttä on tyhjä, etiketti on keskellä ja toimii sijaintipaikkamerkintänä; kun kenttä saa fokusin tai siihen kirjoitetaan sisältöä, etiketti pienenee ja siirtyy sulavasti ylös yläosassa olevaksi yläetiketiksi. Lisäksi tuotetaan kevyt liitäntäfunktio, jolla etiketit ja vihjeet voidaan päivittää paikallaan kielenvaihdon yhteydessä menettämättä syötettyä sisältöä eikä kohdistusta.

## Käyttöesimerkki

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Myös staattisessa HTML-sivussa voi kirjoittaa suoraan seuraavan rakenteen ja hyödyntää puhtaita CSS-tyylejä:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Rajapinnat ja parametrit

- `Input(dom, val = '', type = 'text', cls = '')`: liittää elementtiin `dom` solmun `<label class="Input">` ja palauttaa `[ipt, set, unmount]`
- `ipt`: natiivi `<input>`-elementti, jonka `.value`-arvoa voi lukea ja kirjoittaa suoraan tai asettaa `.disabled = true`
- `set(label, hint?)`: päivittää liukuvan etiketin tekstin paikallaan; jos `hint` annetaan, päivitetään samanaikaisesti fokustilassa näkyvä toissijainen vihje (jos parametria ei anneta tai se on tyhjä, arvo pidetään automaattisesti `' '`, jotta CSS:n tilanvaihto käynnistyy)
- `unmount()`: irrottaa solmun ja siivoaa resurssit

## Tyyliklassit ja tilat

- `.Input`: oletusarvoinen, `52px` korkuinen nestemäisen lasin liukuvaan etikettiin perustuva syöttökenttä, joka tukee RTL-logiikkaan perustuvaa sijoittelua sekä hover-tilan kohdistusvalonkehää
- `.Input.Sm`: kompakti `42px` korkuinen versio, jossa `10px` pyöristetyt kulmat, soveltuu työkalupalkkeihin ja lomakkeiden yhdistettyihin rivimi
- `.Input.Mono`: syötettynä sisältönä käytetään monospaattia `--font-mono`, etiketti säilyttää tavanomaisen sans-serifin
- `.Input.Err`: virhetarkistustila, jossa reunus, kohdistusvalonkehä, kohdistin ja liukuva etiketti vaihtuvat yhtenäisesti varoituspunaiseksi
- `input:disabled`: näyttää automaattisesti poistetun tilan läpikuultavalla harmaalla pohjalla ja poistettuna kohdistimena
