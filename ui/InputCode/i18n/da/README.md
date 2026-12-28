# Indtastning af bekræftelseskode og nedtælling til genafsendelse

Kør `webc add InputCode`. En komponent monterer to inputfelter til konto og bekræftelseskode og indstiller to tekstlinjer på én gang.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-mail', 'Bekræftelseskode', 'Indtast bekræftelseskoden fra e-mailen')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` bruger som standard e-mail, og kontoen er obligatorisk. Hvis formatet er ugyldigt, vises en meddelelse under kontoen, og afsendelsen stoppes. Til SMS-formularer angives `'tel'`, hvorefter `init('Telefonnummer', 'Bekræftelseskode', 'Indtast bekræftelseskoden fra tekstmeldingen')` kaldes.
- `init(account_label, code_label, hint?)` opdaterer de to labels og bekræftelseskodens meddelelse på stedet. Hvis meddelelsen udelades, fjernes den tidligere meddelelse. Ved sprogskifte bevares inputværdier, fokus og nedtælling.
- `sendCode(account, signal)` modtager en streng med e-mailadresse eller telefonnummer uden foranstillede eller efterfølgende mellemrum samt en `AbortSignal`. Funktionen kan returnere antallet af ventesekunder direkte eller som `Promise<number>`. Demoen returnerer som standard `60`, dvs. at genafsendelse er mulig efter 60 sekunder. Ved officiel integration er det antallet af sekunder fra serveren, der gælder.
- Kun positive tal starter nedtællingen. Hvis der returneres `0`, betyder det, at der ikke er afsendt. Når der opstår en fejl, viser knappen en opfordring til at prøve igen. Under afsendelsen viser knappen [Load](https://webc.site/zh/ui/Load)-animationen, og efter vellykket afsendelse vises 「Sendt」 og [cirkulær nedtælling](https://webc.site/zh/ui/Countdown). Ved at hovere, trykke eller fokusere med tastaturet kan man se meddelelsen om genafsendelse. Under afsendelse og nedtælling kan afsendelsen ikke gentages. Når komponenten afmonteres, afbrydes afsendelsesforespørgslen.
- Efter vellykket afsendelse fokuseres inputfeltet til bekræftelseskoden. `code.value` er en streng, der bevarer eventuelle nuller i begyndelsen. Når kontoen skiftes, eller afsendelsen lykkes, ryddes den tidligere bekræftelseskode og den tilhørende fejlmeddelelse. Når den oprindelige konto genvælges, gendannes den resterende nedtællingstid.
- `unmount()` afmonterer de to linjer, afbryder forespørgslen og rydder bekræftelseskoden, timerne og lytterne.

## Formularen har allerede et inputfelt til konto

I eksemplet er `initSender` den `init`-funktion, som denne komponent eksporterer.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Bekræftelseskode', 'Indtast bekræftelseskoden fra e-mailen')
```

`account` er et eksisterende nativt inputfelt, der administreres af formularen. Ved at genbruge den samme `mount` kan nedtællingen bevares på tværs af formularer. SMS-login, registrering og nulstilling af adgangskode opretter hver en afsender med en uafhængig nedtælling.

Når [InputPhone](https://webc.site/zh/ui/InputPhone) kombineres, bruges `mount(form, phone.input, phone.number)`. Det valgfrie tredje parameter er en funktion, der læser kontostrengen. Afsendelse, kontrol af kontoskift og nedtælling bruger alle det fulde nummer, som funktionen returnerer.
