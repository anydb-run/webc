# Editați și salvați pe rândul original

În stânga se afișează numele câmpului și valoarea curentă; pentru valorile goale se afișează doar numele câmpului. Faceți clic pe creion pentru a extinde formularul, apăsați Enter pentru a salva sau Esc pentru a anula. Validarea câmpurilor este gestionată de [Input](https://webc.site/zh/ui/Input). Atunci când trimiterea este respinsă sau apare o excepție în cerere, se afișează un mesaj deasupra butoanelor de operare, păstrând schița pentru a putea încerca din nou.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Oraș')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Orașul în care vă aflați', 'Introduceți numele orașului')
```

- `EditRow(dom, value, editor, onSaved?, render?)` primește șirul curent și editorul. În mod implicit, se afișează ca text; puteți afișa, de asemenea, avatare sau alte elemente prin `render(dom, value)`, returnând opțional o funcție de curățare.
- `editor(form, value)` returnează `[primul câmp de introducere, submit, unmount]`. La trimitere, se apelează `submit()`; în caz de succes, returnează noul șir de afișare, în caz de respingere returnează `null`, iar la excepții aruncă direct eroarea. Se acceptă trimiterea asincronă, păstrând datele introduse în caz de eșec.
- `init(title, invalid?, action?)` actualizează numele câmpului, mesajul de respingere și indicatorul de pictogramă, păstrând conținutul aflat în curs de editare. Un buton extern poate apela, de asemenea, `start(button)` pentru a începe editarea.
- După succes, se apelează `onSaved(value)`. Apelarea `unmount()` curăță formularul și conținutul afișat; salvările deja trimise vor notifica în continuare apelantul.

## Utilizarea separată a rândului de afișare și a formularului

- `editLine(dom, onEdit, pos?)` returnează rândul de afișare. Apelarea `init(title, value, action)` actualizează textul. În stânga, `leading` poate găzdui un avatar, iar `current` afișează valoarea curentă. Creionul folosește [Pop](https://webc.site/zh/ui/Pop) pentru a afișa indicii de operare, poziția implicită fiind în stânga. Clicul pe creion apelează `onEdit`, iar părăsirea paginii apelează `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` montează formularul în containerul specificat și returnează `[init, unmount]`. Apelarea `init(invalid)` setează mesajul de respingere. Editorul poate primi un al treilea parametru pentru butonul de salvare, setând `disabled` înainte ca conținutul să fie gata.
- Când trebuie modificat doar un singur rând de text scurt, puteți folosi direct [InlineEdit](https://webc.site/zh/ui/InlineEdit).
