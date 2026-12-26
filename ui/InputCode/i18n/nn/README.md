# Inntasting av verifikasjonskode og nedteljing før kode kan sendast på nytt

Køyr `webc add InputCode`. Éin komponent monterer to inntastingsfelt, eitt for konto og eitt for verifikasjonskode, og set tekstlinjene for begge på éin gong.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-post', 'Verifikasjonskode', 'Skriv inn verifikasjonskoden frå e-posten')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` brukar e-post som standard, og konto er påkrevd. Er formatet feil, vises ei melding under kontofeltet og sendinga blir stanna. For SMS-skjema sender du inn `'tel'`, og kallar deretter `init('Telefonnummer', 'Verifikasjonskode', 'Skriv inn verifikasjonskoden frå SMS-en')`.
- `init(account_label, code_label, hint?)` oppdaterer dei to etikettane og verifikasjonskodemeldinga på staden. Vek meldinga ut, blir den gamle meldinga fjerna. Ved språkskifte verdar inndata, fokus og nedteljing ved.
- `sendCode(account, signal)` tek imot ei streng med e-postadresse eller telefonnummer utan mellomrom i starten eller slutten, saman med ein `AbortSignal`. Funksjonen kan anten returnere talet på sekund som skal ventast, eller ein `Promise<number>`. I demonstrasjonen blir standardverdien `60` returnert, noko som inneber at koden kan sendast på nytt etter 60 sekund. Ved produksjonsbruk skal talet på sekund frå tenestaren leggjast til grunn.
- Berre positive tal startar nedteljinga. Returnerer funksjonen `0`, tyder det at koden ikkje blei send, og knappen viser ei melding om å prøve på nytt. Under sendinga viser knappen [Load](https://webc.site/zh/ui/Load)-animasjonen. Etter vellykka sending viser han «Sendt» og [ringnedteljing](https://webc.site/zh/ui/Countdown). Ved å føre markøren over, trykkje lett eller bruke tastaturet til å setje fokus, kan ein sjå meldinga om å sende på nytt. Koden kan ikkje sendast fleire gonger medan han blir send eller medan nedteljinga pågår. Når komponenten blir avmontert, blir sendingførespurnaden avbroten.
- Etter vellykka sending blir fokus sett i inntastingsfeltet for verifikasjonskoden. `code.value` er ei streng som tek vare på eventuelle nullar i starten. Når kontoen blir bytt, eller etter vellykka sending, blir den gamle verifikasjonskoden og den tilhøyrande feilmeldinga fjerna. Når ein går tilbake til den opphavlege kontoen, blir den attverande tida gjenoppretta.
- `unmount()` fjerner dei to linjene, avbryter førespurnaden og ryddar verifikasjonskoden, tidtakeren og lyttarane.

## Skjemaet har allereie eit inntastingsfelt for konto

I dømet er `initSender` funksjonen `init` som blir eksportert frå denne komponenten.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Verifikasjonskode', 'Skriv inn verifikasjonskoden frå e-posten')
```

`account` er eit eksisterande, opphavleg inntastingsfelt som blir handsama av skjemaet. Ved å bruke den same `mount`-instansen kan nedteljinga haldast ved lag mellom ulike skjema. For SMS-innlogging, registrering og tilbakestilling av passord opprett kvar sin eigen sendar, slik at kvar har sin eigen uavhengige nedteljing.

Når du kombinerer med [InputPhone](https://webc.site/zh/ui/InputPhone), bruker du `mount(form, phone.input, phone.number)`. Det valfrie tredje argumentet er ein funksjon som les inn kontostrengen. Funksjonen blir brukt ved sending, ved vurdering av endringar i konto og under nedteljinga, og skal returnere det fullstendige nummeret.
