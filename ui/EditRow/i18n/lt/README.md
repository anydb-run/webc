# Redaguokite ir išsaugokite esamoje eilutėje

Kairėje rodomi laukų pavadinimai ir dabartinės vertės; tuščiai reikšmėms rodomas tik lauko pavadinimas. Spustelėję pieštuką atidarykite formą, paspauskite Enter, kad išsaugotumėte, arba Esc, kad atšauktumėte. Laukų validaciją vykdo [Input](https://webc.site/zh/ui/Input). Jei pateikimas atmetamas arba užklausoje įvyksta klaida, virš veiksmų mygtukų rodomas pranešimas, o juodraštis išsaugojamas, kad galėtumėte pakartoti.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Miestas')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Dabartinis miestas', 'Įveskite miesto pavadinimą')
```

- `EditRow(dom, value, editor, onSaved?, render?)` priima dabartinę eilutę ir redaktorių. Pagal numatymą rodoma kaip tekstas; per `render(dom, value)` galima rodyti paveikslėlį ir kitą turinį, grąžinant neprivalomą valymo funkciją.
- `editor(form, value)` grąžina `[pirmasis įvesties laukas, submit, unmount]`. Pateikiant iškviečiamas `submit()`; sėkmingai pateikus grąžinama nauja rodoma eilutė, atmetus – `null`, kilus klaidai ji tiesiog išmetama. Palaikomas asinchroninis pateikimas; nepavykus įvestis išsaugoma.
- `init(title, invalid?, action?)` atnaujina lauko pavadinimą, atmetimo pranešimą ir piktogramos patarimą, išsaugodama redaguojamą turinį. Išorinis mygtukas taip pat gali iškviesti `start(button)`, kad pradėtų redagavimą.
- Sėkmingai išsaugojus iškviečiamas `onSaved(value)`. Iškviestus `unmount()` išvalomi forma ir rodomas turinys, tačiau apie jau pateiktą išsaugojimą skambintojas informuojamas.

## Atskirai naudokite rodymo eilutę ir formą

- `editLine(dom, onEdit, pos?)` grąžina rodymo eilutę. Iškviestus `init(title, value, action)` atnaujinamas tekstas. Kairėje esančiame `leading` galima pritvirtinti paveikslėlį, o `current` rodo dabartinę vertę. Pieštukas naudoja [Pop](https://webc.site/zh/ui/Pop) veiksmų patarimams; pagal numatymą jis rodomas kairėje. Spustelėjus pieštuką iškviečiamas `onEdit`, o palikus puslapį – `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` nurodytame konteineryje pritvirtina formą ir grąžina `[init, unmount]`. Iškviestus `init(invalid)` nustatomas atmetimo pranešimas. Redaktorius gali priimti trečią parametrą – išsaugojimo mygtuką, kurio `disabled` būsena nustatoma, kol turinys dar nėra paruoštas.
- Jei reikia pakeisti tik vieną trumpą teksto eilutę, galima tiesiogiai naudoti [InlineEdit](https://webc.site/zh/ui/InlineEdit).
