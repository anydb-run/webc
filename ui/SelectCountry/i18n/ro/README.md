# Casetă de selecție pentru țări sau regiuni, căutabilă

Extindeți lista pentru a selecta direct sau introduceți numele în limba curentă, numele în engleză, codul regional de două cifre sau prefixul telefonic pentru a filtra. Folosiți tastele de direcție și Enter pentru a confirma, iar Esc pentru a anula. Caseta de text afișează numele localizat, iar callback-ul returnează codul regional stabil de două cifre.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` deduce implicit regiunea inițială pe baza limbii interfeței curente. La schimbarea limbii, opțiunile selectate și termenul de căutare introdus sunt păstrate.
- `input` este o casetă de text nativă. `getVal()` returnează codul regional confirmat. `isEditing()` indică dacă se efectuează o căutare.
- `setVal(code, notify = false)` actualizează selecția, fără a declanșa callback-ul în mod implicit. `unmount()` curăță nodul, ascultătorii și abonarea la schimbările de limbă.
- Selectorul reutilizează interacțiunea la tastatură și bara de derulare virtuală din [SelectSearch](https://webc.site/zh/ui/SelectSearch). Partajează datele [country](https://webc.site/zh/ui/country) cu [InputPhone](https://webc.site/zh/ui/InputPhone). O regiune este afișată o singură dată; regiunile care partajează același prefix telefonic pot fi selectate separat.
