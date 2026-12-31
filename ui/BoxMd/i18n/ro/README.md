# Citirea Markdown într-o fereastră pop-up

Rulați `webc add BoxMd` pentru afișarea acoperământului de utilizare, a documentației de asistență și a paginilor de instrucțiuni. La apelare, se transmite adresa fișierului Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` reutilizează [Box](https://webc.site/zh/ui/Box) și [Md](https://webc.site/zh/ui/Md). În mod implicit se montează pe nodul rădăcină al paginii; la închidere se restabilește focusul anterior, iar `await BoxMd(url)` returnează `false`. Fereastra pop-up este destinată exclusiv citirii; închiderea acesteia nu trimite nicio înregistrare de acord.

- Componenta solicită adresa documentului printr-o cerere `GET`; când serverul răspunde cu succes, returnează direct textul Markdown. Componenta citește corpul mesajului prin `Response.text()`, iar la eroare de rețea sau la un răspuns care nu este 2xx se afișează un buton de reîncercare.
- `$LANG` din adresă este înlocuit cu limba curentă, de exemplu `/legal/zh/terms.md`. La schimbarea limbii în fereastra pop-up, conținutul se reîncarcă, iar cererea anterioară este anulată.
- Titlul de nivel 1 din prima linie a documentului se afișează deasupra corpului textului. Linkurile și imaginile relative se rezolvă relativ la directorul documentului.
- Fereastra pop-up ocupă cel mult 76% din înălțimea viewport-ului, iar zona de derulare a textului ocupă cel mult 68%. Documentele scurte se redimensionează în funcție de conținut, iar documentele lungi se derulează printr-o bară de derulare virtuală a [Scroll](https://webc.site/zh/ui/Scroll), cu suport pentru tragere, rotiță și touch.
- La deschiderea ferestrei pop-up se afișează imediat [Load](https://webc.site/zh/ui/Load), în timp ce se solicită documentul și se încarcă componentele de randare și derulare după caz. În caz de eșec la încărcare, se poate reîncerca. Tasta `Esc` închide doar fereastra pop-up din prim-plan. Pentru închiderea manuală, folosiți exportul numit `mdDialog(url, dom?)`, care returnează `[result, close]`. Apelați `close()` pentru a închide fereastra pop-up, iar `await result` pentru a aștepta finalizarea acesteia.
