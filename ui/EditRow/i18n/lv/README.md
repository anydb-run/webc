# Rediģējiet un saglabājiet oriģinālajā rindā

Kreisajā pusē tiek parādīti lauku nosaukumi un pašreizējās vērtības; tukšām vērtībām tiek parādīts tikai lauka nosaukums. Noklikšķiniet uz zīmuļa, lai paplašinātu veidlapu, nospiediet Enter, lai saglabātu, vai Esc, lai atceltu. Lauku validāciju apstrādā [Input](https://webc.site/zh/ui/Input). Ja iesniegšana tiek noraidīta vai pieprasījumā rodas izņēmums, virs darbības pogas tiek parādīts paziņojums, un melnraksts tiek saglabāts, lai to varētu mēģināt vēlreiz.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Pilsēta')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Pašlaik dzīvesvieta', 'Lūdzu, ievadiet pilsētas nosaukumu')
```

- `EditRow(dom, value, editor, onSaved?, render?)` pieņem pašreizējo virkni un redaktoru. Pēc noklusējuma saturs tiek parādīts kā teksts; ar `render(dom, value)` var parādīt arī avatārus un citu saturu, atgriežot opcionālu tīrīšanas funkciju.
- `editor(form, value)` atgriež `[pirmā ievades lauka elements, submit, unmount]`. Piesakoties tiek izsaukts `submit()`; veiksmes gadījumā tiek atgriezta jaunā parādāmā virkne, noraidīšanas gadījumā — `null`, bet izņēmuma gadījumā kļūda tiek izmesta. Tiek atbalstīts asinhrons iesniegšanas process; neveiksmes gadījumā ievadītais saturs tiek saglabāts.
- `init(title, invalid?, action?)` atjaunina lauka nosaukumu, noraidījuma paziņojumu un ikonas norādi, saglabājot pašlaik rediģējamo saturu. Arī ārēja poga var izsaukt `start(button)`, lai sāktu rediģēšanu.
- Veiksmes gadījumā tiek izsaukts `onSaved(value)`. Izsaucot `unmount()`, tiek notīrīta veidlapa un parādāmais saturs; par jau iesniegtu saglabāšanu izsaukējs tik un tā tiek informēts.

## Atsevišķa parādāmās rindas un veidlapas izmantošana

- `editLine(dom, onEdit, pos?)` atgriež parādāmo rindu. Ar `init(title, value, action)` var atjaunināt tekstu. Kreisajā pusē esošajā `leading` var piesaistīt avatāru, bet `current` parāda pašreizējo vērtību. Zīmulis izmanto [Pop](https://webc.site/zh/ui/Pop), lai parādītu darbības norādes; noklusējuma pozīcija ir kreisajā pusē. Noklikšķinot uz zīmuļa, tiek izsaukts `onEdit`, bet, aizverot lapu, tiek izsaukts `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` pievieno veidlapu norādītajā konteinerā un atgriež `[init, unmount]`. Ar `init(invalid)` var iestatīt noraidījuma paziņojumu. Redaktors var saņemt trešo parametru — saglabāšanas pogu, kurai pirms satura gatavības var iestatīt `disabled`.
- Ja jāmaina tikai viena īsa teksta rinda, var tieši izmantot [InlineEdit](https://webc.site/zh/ui/InlineEdit).
