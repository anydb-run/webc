# Muokkaa alkuperäisellä rivillä ja tallenna

Vasemmalla näkyvät kentän nimi ja nykyinen arvo; tyhjässä arvossa näkyy vain kentän nimi. Napsauta kynää avataksesi lomakkeen, paina Enter tallentaaksesi tai Esc keskeyttääksesi. Kenttävalidoinnin hoitaa [Input](https://webc.site/zh/ui/Input). Jos lähetys hylätään tai pyynnössä on virhe, ilmoitus näytetään toimintopainikkeiden yläpuolella ja luonnos säilytetään uudelleenyritystä varten.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Kaupunki')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Nykyinen kaupunki', 'Syötä kaupungin nimi')
```

- `EditRow(dom, value, editor, onSaved?, render?)` ottaa vastaan nykyisen merkkijonon ja editorin. Oletuksena sisältö esitetään tekstinä, mutta avatarin ym. voi esittää myös funktion `render(dom, value)` avulla; palautetaan tarvittaessa siivousfunktio.
- `editor(form, value)` palauttaa `[ensimmäinen syöttökenttä, submit, unmount]`. Lähetettäessä kutsutaan `submit()`-funktiota: onnistuessa palautetaan uusi esitettävä merkkijono, hyläyksessä `null` ja poikkeuksessa virhe heitetään suoraan. Asynkroninen lähetys on tuettu, ja epäonnistuessa syötetty sisältö säilytetään.
- `init(title, invalid?, action?)` päivittää kentän nimen, hylkäysilmoituksen ja kuvakkeen vihjeen, mutta säilyttää parhaillaan muokattavan sisällön. Ulkoinen painike voi käynnistää muokkaamisen kutsumalla `start(button)`-funktiota.
- Onnistumisen jälkeen kutsutaan `onSaved(value)`-funktiota. Kutsu `unmount()`-funktiota poistaaksesi lomake ja esityssisältö; jo lähetetty tallennus ilmoitetaan silti kutsujalle.

## Esitysrivin ja lomakkeen erillinen käyttö

- `editLine(dom, onEdit, pos?)` palauttaa esitysrivin. Kutsu `init(title, value, action)` päivittääksesi tekstit. Vasemmalla olevaan `leading`-kohtaan voidaan liittää avatar, ja `current` näyttää nykyisen arvon. Kynä käyttää [Pop](https://webc.site/zh/ui/Pop)-komponenttia toimintovihjeen näyttämiseen, ja oletussijainti on vasemmalla. Kynän napsautus kutsuu `onEdit`-funktion, ja sivulta poistuttaessa kutsutaan `unmount()`-funktiota.
- `editForm(dom, editor, value, onSaved, onCancel)` lisää lomakkeen määritettyyn astiakkeeseen ja palauttaa `[init, unmount]`. Kutsu `init(invalid)` määrittääksesi hylkäysilmoituksen. Editorille voidaan välittää kolmantena parametrina tallennuspainike, jonka `disabled`-ominaisuus asetetaan ennen sisällön valmistumista.
- Jos muokattavana on vain yksi lyhyt tekstrivi, voidaan käyttää suoraan komponenttia [InlineEdit](https://webc.site/zh/ui/InlineEdit).
