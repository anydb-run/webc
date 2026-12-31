# Inntastingsfelt for verifiseringskode og nedtelling for gjeninnsending

Kjør `webc add InputCode`. Én komponent monterer to inntastingsfelt, ett for konto og ett for verifiseringskode, og setter to tekstlinjer på én gang.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-post', 'Verifiseringskode', 'Skriv inn verifiseringskoden fra e-posten')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` bruker e-post som standard, og kontofeltet er obligatorisk. Ved ugyldig format vises en melding under kontofeltet, og sendingen stanses. For SMS-skjemaer sender du inn `'tel'` og kaller deretter `init('Telefonnummer', 'Verifiseringskode', 'Skriv inn verifiseringskoden fra SMS-en')`.
- `init(account_label, code_label, hint?)` oppdaterer de to etikettene og meldingen for verifiseringskoden på stedet. Hvis meldingen utelates, fjernes den gamle meldingen. Ved språkskifte beholdes inndata, fokus og nedtelling.
- `sendCode(account, signal)` tar imot en e-postadresse eller et telefonnummer som streng uten mellomrom i hver ende, samt en `AbortSignal`. Funksjonen kan returnere antallet ventende sekunder direkte eller en `Promise<number>`. Eksemplet returnerer standardverdien `60`, som betyr at det er tillatt å sende på nytt etter 60 sekunder. Ved produksjonsbruk skal antallet sekunder som serveren returnerer, legges til grunn.
- Kun positive tall starter nedtellingen. En returverdi på `0` betyr at koden ikke er sendt, og ved en feil viser knappen en melding om å prøve igjen. Mens koden sendes, viser knappen [Load](https://webc.site/zh/ui/Load)-animasjonen. Etter vellykket sending vises «Sendt» og [en ringformet nedtelling](https://webc.site/zh/ui/Countdown). Ved å føre musepekeren over, trykke lett eller bruke tastaturfokus kan du se informasjon om gjeninnsending. Koden kan ikke sendes på nytt mens sendingen eller nedtellingen pågår. Når komponenten avmonteres, avbrytes sendingforespørselen.
- Etter vellykket sending flyttes fokus til inntastingsfeltet for verifiseringskoden. `code.value` er en streng som beholder eventuelle nuller i starten. Når kontoen skiftes eller sendingen lykkes, fjernes både den gamle verifiseringskoden og den tilhørende feilmeldingen. Når den opprinnelige kontoen velges igjen, gjenopprettes den gjenværende nedtellingen.
- `unmount()` avmonterer de to linjene, avbryter forespørselen og rydder verifiseringskoden, tidtakeren og lytterne.

## Skjemaet har allerede et inntastingsfelt for konto

I eksemplet er `initSender` den `init`-funksjonen som eksporteres fra denne komponenten.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Verifiseringskode', 'Skriv inn verifiseringskoden fra e-posten')
```

`account` er et eksisterende, opprinnelig inntastingsfelt som administreres av skjemaet. Ved å gjenbruke den samme `mount`-kallingen kan nedtellingen beholdes på tvers av skjemaer. For SMS-innlogging, registrering og tilbakestilling av passord opprettes hver sin sender, og hver har sin egen uavhengige nedtelling.

Når du kombinerer med [InputPhone](https://webc.site/zh/ui/InputPhone), bruker du `mount(form, phone.input, phone.number)`. Det valgfrie tredje argumentet er en funksjon som leser kontostrengen. Sending, kontroll av endringer i konto og nedtelling bruker alle det fullstendige nummeret som funksjonen returnerer.
