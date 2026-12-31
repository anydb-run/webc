# Casetă de introducere cu etichetă flotantă și efect de sticlă lichidă

O casetă de introducere cu etichetă flotantă implementată exclusiv în CSS. Când nu există text introdus, eticheta este centrată și acționează ca indiciu de rezervă; la focalizare sau când există deja conținut, se micșorează și se deplasează lin în sus, devenind o etichetă superioară. De asemenea, exportă o funcție ușoară de montare, permițând actualizarea pe loc a etichetei și a indiciului la schimbarea limbii, fără a pierde conținutul introdus sau focalizarea.

## Puncte cheie de integrare

Pentru montare este necesar doar containerul. În mod implicit se generează o casetă de text goală. `init(label, hint?)` setează o singură dată eticheta flotantă și indiciul de focalizare; valoarea introdusă, starea obligatorie și cea de dezactivare se controlează direct prin elementul nativ de tip input. Înainte de a elimina formularul, apelați `unmount()`.

Pentru parole se poate utiliza [InputPassword](https://webc.site/zh/ui/InputPassword), iar pentru codurile de verificare se poate utiliza [InputCode](https://webc.site/zh/ui/InputCode). Atât caseta de parolă, cât și caseta de cod de verificare legată de un cont existent returnează `[input, init, unmount]`.

## Exemplu de utilizare

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Chiar și într-o pagină HTML statică, puteți scrie direct următoarea structură pentru a reutiliza stilurile CSS pure:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interfețe și parametri

- `Input(dom, val = '', type = 'text', cls = '')`: montează un `<label class="Input">` în `dom` și returnează `[ipt, init, unmount]`
- `ipt`: elementul nativ `<input>`; puteți citi/scrie direct `.value` sau seta `.disabled = true`
- `init(label, hint?)` actualizează textul pe loc, păstrând conținutul introdus și focalizarea. Dacă indiciul este omis, acesta se șterge, dar se păstrează spațiul necesar pentru comutarea stărilor CSS.
- `unmount()`: dezmontează nodul și curăță resursele

## Clase de stil și descrieri ale stărilor

- `.Input`: casetă de introducere flotantă cu efect de sticlă lichidă, cu înălțimea implicită de `52px`, care suportă poziționarea logică RTL și un inel de focalizare la trecerea cursorului
- `.Input.Sm`: versiune compactă, cu înălțimea de `42px` și colțuri rotunjite de `10px`, potrivită pentru barele de instrumente și rândurile compuse din formulare
- `.Input.Mono`: conținutul introdus trece la fontul monospațiat `--font-mono`, în timp ce eticheta rămâne cu fontul sans-serif standard
- `.Input.Err`: stare de validare cu eroare; chenarul, inelul de focalizare, cursorul și eticheta flotantă trec uniform la roșu de avertizare
- `input:disabled`: afișează automat o stare dezactivată, cu fundal gri semitransparent și cursor dezactivat

## Casete de introducere compuse

- `.InputStack` aranjează vertical controalele formularului, astfel încât mesajele de eroare să apară imediat sub caseta de introducere corespunzătoare. Distanța poate fi modificată prin `--input-gap`.
- `.InputRow` afișează caseta de introducere alături de controale precum selectorul de prefix telefonic și butonul de cod de verificare; caseta de introducere ocupă lățimea rămasă.
- Se importă implicit `inputAction` din `Input/action.js` pentru a fi utilizat împreună cu [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` returnează `{ input, init, row, button, unmount }`. Se transmite clasa de iconiță a butonului, apoi se setează numele pentru accesibilitate și comportamentul la clic. Comutatorul de afișare a parolei și selectorul de dată folosesc aceeași structură.
- După adăugarea `.InputGroup` la rândul compus, mesajul de eroare va fi plasat sub întregul rând. Prefixul telefonic, butonul de cod de verificare și comutatorul de afișare a parolei vor rămâne pe loc.

## Mesaje de eroare

Mesajul vechi se ascunde în timpul introducerii. Conținutul deja completat este verificat la pierderea focalizării; câmpurile obligatorii goale sunt semnalate la trimitere sau la apelarea `reportValidity()`. Când mai multe câmpuri prezintă erori simultan, focalizarea revine la primul câmp cu eroare. Mesajul este asociat cu caseta de introducere prin `aria-errormessage`, păstrând atributul `aria-describedby` existent.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Numele de utilizator nu poate conține @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Nume de utilizator')
inputRequired(name)
```

- `inputRequired(input)` setează câmpul ca fiind obligatoriu. În cazul casetelor de text obișnuite fără format personalizat, se blochează și conținutul format exclusiv din spații goale. La parole, spațiile introduse de utilizator sunt păstrate.
- `inputValidity(input, message, show?)` actualizează imediat validarea nativă și returnează mesajul afișat în prezent. Transmiteți `false` în timpul introducerii pentru a amâna afișarea; transmiteți `true` în situații care necesită o notificare imediată, cum ar fi selectarea unui fișier incorect. La schimbarea limbii, omiteți al treilea parametru pentru a păstra starea de afișare. Un șir gol șterge eroarea personalizată, dar verificările native pentru câmpul obligatoriu și format rămân active.
- `Input` leagă automat mesajele. Pentru controalele native independente, după montare se poate apela `const unbind = inputFeedback(input)`, de exemplu pentru selectorul de fișiere pentru imaginea de profil. Înainte de eliminare, apelați `unbind()`.
- Pentru rezultatele determinate de mai multe câmpuri, se poate utiliza `errorBox('EditError')` pentru a crea un nod de mesaj la nivel de formular. Formularul va scrie textul în cazul unui eșec, iar acesta va fi șters la reintroducerea datelor sau la reîncercare. Problemele de rețea și eșecurile de salvare nu modifică validitatea nativă a câmpurilor.
