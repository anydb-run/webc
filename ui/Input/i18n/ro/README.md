# Casetă de introducere cu etichetă flotantă și efect de sticlă lichidă

O casetă de introducere cu etichetă flotantă implementată exclusiv în CSS. Când nu există text introdus, eticheta este centrată și acționează ca indiciu de rezervă; la focalizare sau când există deja conținut, se micșorează și se deplasează lin în sus, devenind o etichetă superioară. De asemenea, exportă o funcție ușoară de montare, permițând actualizarea pe loc a etichetei și a indiciului la schimbarea limbii, fără a pierde conținutul introdus sau focalizarea.

## Exemplu de utilizare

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

Chiar și într-o pagină HTML statică, puteți scrie direct următoarea structură pentru a reutiliza stilurile CSS pure:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interfețe și parametri

- `Input(dom, val = '', type = 'text', cls = '')`: montează un `<label class="Input">` în `dom` și returnează `[ipt, set, unmount]`
- `ipt`: elementul nativ `<input>`; puteți citi/scrie direct `.value` sau seta `.disabled = true`
- `set(label, hint?)`: actualizează pe loc textul etichetei flotante; dacă se transmite `hint`, actualizează simultan și indiciul secundar de la focalizare (dacă nu este transmis sau este o valoare goală, se menține automat `' '` pentru a declanșa schimbarea de stare în CSS)
- `unmount()`: dezmontează nodul și curăță resursele

## Clase de stil și descrieri ale stărilor

- `.Input`: casetă de introducere flotantă cu efect de sticlă lichidă, cu înălțimea implicită de `52px`, care suportă poziționarea logică RTL și un inel de focalizare la trecerea cursorului
- `.Input.Sm`: versiune compactă, cu înălțimea de `42px` și colțuri rotunjite de `10px`, potrivită pentru barele de instrumente și rândurile compuse din formulare
- `.Input.Mono`: conținutul introdus trece la fontul monospațiat `--font-mono`, în timp ce eticheta rămâne cu fontul sans-serif standard
- `.Input.Err`: stare de validare cu eroare; chenarul, inelul de focalizare, cursorul și eticheta flotantă trec uniform la roșu de avertizare
- `input:disabled`: afișează automat o stare dezactivată, cu fundal gri semitransparent și cursor dezactivat
