# Introducere cod de verificare și numărătoare inversă pentru retrimitere

Rulați `webc add InputCode`. Un component atașează două câmpuri de introducere, pentru cont și cod de verificare, setând dintr-o dată cele două rânduri de text.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-mail', 'Cod de verificare', 'Introduceți codul de verificare din e-mail')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` folosește implicit e-mailul; contul este obligatoriu. Dacă formatul este incorect, se afișează un mesaj sub câmpul de cont și trimiterea se oprește. Pentru formularul de SMS, transmiteți `'tel'`, apoi apelați `init('Număr de telefon', 'Cod de verificare', 'Introduceți codul de verificare din SMS')`.
- `init(account_label, code_label, hint?)` actualizează pe loc cele două etichete și mesajul de ajutor pentru codul de verificare. Dacă mesajul este omis, cel vechi se șterge. La schimbarea limbii, se păstrează valorile introduse, focusul și numărătoarea inversă.
- `sendCode(account, signal)` primește un șir de caractere cu e-mailul sau numărul de telefon, cu spațiile de la început și de la sfârșit eliminate, împreună cu un `AbortSignal`. Poate returna direct numărul de secunde de așteptare sau un `Promise<number>`. Exemplul returnează implicit `60`, adică retrimiterea este permisă după 60 de secunde. Într-o integrare reală, se va folosi numărul de secunde returnat de server.
- Doar un număr pozitiv pornește numărătoarea inversă. Valoarea `0` indică faptul că mesajul nu a fost trimis; în caz de eroare, butonul solicită o reîncercare. În timpul trimiterii, butonul afișează animația [Load](https://webc.site/zh/ui/Load); după trimiterea cu succes, afișează „Trimis" și [numărătoarea inversă circulară](https://webc.site/zh/ui/Countdown). La trecerea cu mouse-ul, atingere sau focusare prin tastatură, se poate vedea mesajul de retrimitere. În timpul trimiterii și al numărătorii inverse, trimiterea repetată nu este permisă. La dezactivarea componentei, cererea de trimitere este anulată.
- După trimiterea cu succes, focusul se mută pe câmpul de introducere a codului de verificare. `code.value` este un șir de caractere care păstrează zerourile de la început. La schimbarea contului sau după trimiterea cu succes, codul de verificare vechi și mesajul de eroare asociat se șterg. La revenirea la contul anterior, se restabilește timpul rămas.
- `unmount()` dezactivează cele două rânduri, anulează cererea și curăță codul de verificare, temporizatorul și ascultătorii.

## Formularul are deja un câmp de introducere pentru cont

În exemplu, `initSender` este funcția `init` exportată de acest component.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Cod de verificare', 'Introduceți codul de verificare din e-mail')
```

`account` este un câmp de introducere nativ existent, gestionat de formular. Reutilizarea aceluiași `mount` permite păstrarea numărătorii inverse între formulare. Autentificarea prin SMS, înregistrarea și resetarea parolei creează fiecare un emițător separat, cu propriile numărătoare inverse independente.

La combinarea cu [InputPhone](https://webc.site/zh/ui/InputPhone), utilizați `mount(form, phone.input, phone.number)`. Al treilea parametru opțional este o funcție care citește șirul de caractere al contului; trimiterea, detectarea modificărilor contului și numărătoarea inversă folosesc numărul complet returnat de această funcție.
