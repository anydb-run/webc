# Așteaptă confirmarea utilizatorului înainte de a executa operațiunea

Se aplică operațiunilor care necesită o nouă confirmare, cum ar fi reîmprospătarea tokenului sau ștergerea înregistrărilor. Clic pe „Confirmă" returnează `true`; anularea, apăsarea tastei Esc, clic pe overlay sau pe butonul de închidere de dedesubt returnează `false`. După ce fereastra pop-up se închide și focusul revine la elementul original, partea apelantă decide dacă inițiază sau nu cererea.

```js
if (await Confirm('Reîmprospătare token?')) await refresh()
```

## Redenumirea butoanelor în funcție de operațiune

```js
const accepted = await Confirm(
  'Ștergere token?',
  'După ștergere, datele nu pot fi recuperate, iar aplicațiile asociate își vor pierde permisiunile de acces.',
  'Șterge tokenul',
  'Păstrează'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` returnează `Promise<boolean>`. Titlul este obligatoriu; descrierea este ascunsă implicit, iar butoanele afișează implicit „Confirmă" și „Anulează".
- Toate textele sunt afișate ca text simplu. La deschidere, focusul se află pe butonul de anulare; tasta Tab comută între butoane, iar Enter sau Spațiu execută operațiunea curentă.
- Fiecare apel așteaptă independent. În cazul deschiderilor suprapuse, tasta Esc anulează doar fereastra din prim-plan.

## Actualizarea textelor și închiderea anticipată

```js
const [result, init, close] = confirmOpen('Ștergere token?')
init('Ștergere token?', 'După ștergere, datele nu pot fi recuperate.', 'Șterge', 'Păstrează')
```

- Apelați `init(title, detail?, accept?, cancel?)` în callback-ul `$i18n` al paginii pentru a actualiza textele pe loc, păstrând focusul. Textele implicite ale butoanelor se actualizează în funcție de limbă.
- La descărcarea paginii, apelați `close()` pentru a anula doar această confirmare; apelurile repetate nu au efect. Valoarea returnată de `await result` este identică cu cea a lui `await Confirm(...)`.
- Când personalizați layout-ul [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` returnează `[init, unmount]`. Clic pe un buton apelează `done(true)` sau `done(false)`; închiderea și descărcarea sunt gestionate de nivelul exterior.
