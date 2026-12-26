# Inmatning av verifieringskod och nedräkning för att skicka igen

Kör `webc add InputCode`. Komponenten monterar två inmatningsfält – ett för konto och ett för verifieringskod – samt ställer in text för båda raderna i ett steg.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-post', 'Verifieringskod', 'Ange verifieringskoden i e-postmeddelandet')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` använder e-post som standard och kontot är obligatoriskt. Vid felaktigt format visas en varning under kontot och skicket stoppas. För SMS-formulär anges `'tel'`, därefter anropas `init('Mobilnummer', 'Verifieringskod', 'Ange verifieringskoden i SMS:et')`.
- `init(account_label, code_label, hint?)` uppdaterar de två radernas etiketter och verifieringskodsmeddelandet på plats. Om meddelandet utelämnas raderas tidigare meddelanden. Bytning av språk bevarar inmatade värden, fokus och nedräkning.
- `sendCode(account, signal)` tar emot en sträng med e-postadress eller mobilnummer (utan blanksteg i ändarna) samt en `AbortSignal`. Kan returnera antalet vänteseunder direkt eller som `Promise<number>`. Exemplet returnerar som standard `60`, dvs att återuppskick tillåts efter 60 sekunder. I produktion följer man de sekunder servern returnerar.
- Endast positiva tal startar nedräkningen. Returnerade `0` betyder att inget skickades; vid fel visas en prompt i knappen om att försöka igen. Under skicket visas [Load](https://webc.site/zh/ui/Load)-animation i knappen, och efter lyckat skick visas "Skickat" samt [ringformad nedräkning](https://webc.site/zh/ui/Countdown). Vid sväpning, beröring eller tangentbordsfokus kan man se information om att skicka igen. Dubbla skick är inte tillåtna under skick och nedräkning. Komponentens avmontering avbryter skickförfrågan.
- Efter lyckat skick placeras fokus i verifieringskodsfältet. `code.value` är en sträng som bevarar inledande nollor. Vid bytning av konto eller efter lyckat skick rensas tidigare verifieringskod och tillhörande felmeddelande. Vid återgång till ursprungligt konto återställs återstående tid.
- `unmount()` avmonterar båda raderna, avbryter förfrågningar och rensar verifieringskod, timer och lyssnare.

## Formuläret har redan ett kontoinmatningsfält

I exemplet är `initSender` komponentens exporterade `init`.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Verifieringskod', 'Ange verifieringskoden i e-postmeddelandet')
```

`account` är ett befintligt nativt inmatningsfält som hanteras av formuläret. Genom att återanvända samma `mount` kan nedräkningen bevaras över formulär. SMS-inloggning, registrering och lösenordsåterskapning skapar var sin sändare med oberoende tidtagning.

I kombination med [InputPhone](https://webc.site/zh/ui/InputPhone) används `mount(form, phone.input, phone.number)`. Det valfria tredje argumentet är en funktion som läser kontot som sträng; skick, detektering av kontolländringar och nedräkning använder det fullständiga nummer den returnerar.
