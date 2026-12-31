# Casetă de text în care se poate vizualiza parola introdusă

Executați `webc add InputPassword`. Componenta reutilizează eticheta flotantă și caseta de text nativă din [Input](https://webc.site/zh/ui/Input). Faceți clic pe pictograma cu ochi din dreapta pentru a comuta între afișare și ascundere, păstrând valoarea introdusă și poziția cursorului.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Parolă nouă', 'Introduceți o parolă nouă')
```

- `InputPassword(dom, value?, cls?)` ascunde implicit parola, iar valoarea inițială este goală. `cls` acceptă stiluri precum `Sm`, `Err` și alte [stiluri Input](https://webc.site/zh/ui/Input).
- La autentificare se utilizează implicit `current-password`. La înregistrare sau resetare parolă, setați `input.autocomplete` la `new-password`.
- `init(label, hint?)` actualizează simultan eticheta și mesajul de ajutor la focalizare; dacă mesajul este omis, cel vechi este șters. Poate fi apelat în interiorul unei funcții de callback `$i18n`. Textul pentru citirea cu voce tare a butonului de vizualizare este actualizat automat de componentă.
- Când se setează `input.disabled = true`, butonul de vizualizare este ascuns. Apelarea `unmount()` șterge parola, elimină nodul și anulează ascultătorii de evenimente.
