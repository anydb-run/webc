# Luettelo, jossa on prioriteetit ja toimintovalikko

Näytetään prioriteetin mukaan korkeimmasta alimpaan, ja saman prioriteetin kohteiden alkuperäinen järjestys säilyy. Soveltuu hyvin esimerkiksi nykyisen tilin tai pääyhteystiedon sijoittamiseen ensimmäiselle riville. Alkuperäistä luetteloa ei muuteta.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Valitse'])
  }
)
```

`render(item, { row, tools, menu, un_li })` suoritetaan kerran kunkin tietueen osalta. Liitä pääsisältö kohteeseen `row` ja profiilikuva tai lisänapit kohteeseen `tools`. Tyhjä työkalualue jätetään automaattisesti pois.

`menu([[pick, iconClass?], ...])` käyttää komponenttia [DropMenu](https://webc.site/zh/ui/DropMenu). Valinnan jälkeen kutsutaan funktiota `pick(trigger)`. Palautettu `init(title, label_li)` voi päivittää tekstin paikan päällä. Lisää ylimääräiset kuuntelijat ja alikomponenttien siivousfunctiot kohteeseen `un_li`, ja sivulta poistuessa kutsutaan `unmount()`.

## Parametrit ja vienti

`ManageList(dom, item_li, priority, render)` palauttaa purkufunktion.

- `dom` on kiinnityssäiliö, `item_li` on alkuperäinen tietueiden taulukko, ja `priority(item)` palauttaa numeerisen prioriteetin. Kohteet järjestetään vakaasti korkeimmasta alimpaan, eikä alkuperäistä taulukkoa muokata.
- `render(item, context)` luo sisällön kullekin tietueelle. `context` sisältää kohteet `row`, `tools`, `menu` ja `un_li`. `row` on päärivin solmu, `tools` on työkalualueen solmu, ja `un_li` kerää kuuntelijat sekä alikomponenttien siivousfunctiot.
- `menu(action_li)` luo toimintavalikon. Jokainen `action_li`-alkio on muotoa `[pick, iconClass?]`, ja funktio palauttaa DropMenu-komponentin alustusfunktion `init(title, label_li)`.
