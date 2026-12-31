# Palaukite, kol naudotojas patvirtins, ir tik tada vykdykite veiksmą

Tinka veiksmams, kuriems reikia papildomo patvirtinimo, pavyzdžiui, atnaujinti žetoną arba ištrinti įrašą. Spustelėjus „Patvirtinti" grąžinama `true`, o atšaukus, paspaudus Esc, spustelėjus užtemdymą arba apatinį uždarymo mygtuką – `false`. Uždavus dialogą ir atkūrus pradinį fokusą, kviečiantysis kodas nusprendžia, ar siųsti užklausą.

```js
if (await Confirm('Atnaujinti žetoną?')) await refresh()
```

## Pavadinkite mygtukus pagal atliekamą veiksmą

```js
const accepted = await Confirm(
  'Ištrinti žetoną?',
  'Ištrinus atkurti nebus galima, o susietos programos praras prieigos teises.',
  'Ištrinti žetoną',
  'Palikti'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` grąžina `Promise<boolean>`. Pavadinimas privalomas, aprašymas pagal numatymą paslėptas, o mygtukai pagal numatymą rodomi kaip „Patvirtinti" ir „Atšaukti".
- Visas tekstas rodomas kaip paprastas tekstas. Atidarius fokusas suteikiamas mygtukui „Atšaukti"; paspaudus Tab perjungiami mygtukai, o Enter arba tarpas atlieka dabartinį veiksmą.
- Kiekvienas kvietimas laukiamas atskirai. Atidarant sluoksniuotus langus Esc atšaukia tik viršutinį.

## Atnaujinkite tekstą ir uždarykite iš anksto

```js
const [result, init, close] = confirmOpen('Ištrinti žetoną?')
init('Ištrinti žetoną?', 'Ištrinus atkurti nebus galima.', 'Ištrinti', 'Palikti')
```

- Šiame puslapio `$i18n` grąžinamajame kvietinyje iškvieskite `init(title, detail?, accept?, cancel?)`, kad vietoje atnaujintumėte tekstą ir išsaugotumėte fokusą. Mygtukų tekstas pagal numatymą atnaujinamas pagal kalbą.
- Puslapiui išsikraunant iškvieskite `close()`, kad atšauktumėte tik šį patvirtinimą; pakartotiniai kvietimai neturi poveikio. `await result` grąžinama reikšmė yra tokia pati kaip `await Confirm(...)`
- Kai pasirinktinai kuriate [Box](https://webc.site/zh/ui/Box) išdėstymą, `confirmMount(card, done)` grąžina `[init, unmount]`. Spustelėjus mygtuką iškviečiama `done(true)` arba `done(false)`, o uždarymą ir išmontavimą valdo išorinis kodas.
