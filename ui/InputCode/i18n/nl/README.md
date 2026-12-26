# Invoer verificatiecode en aftelklok voor opnieuw verzenden

Voer `webc add InputCode` uit. Eén component monteert twee invoervelden voor account en verificatiecode en zet in één keer beide tekstregels in.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-mailadres', 'Verificatiecode', 'Voer de verificatiecode uit de e-mail in')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` gebruikt standaard e-mail; het account is verplicht. Bij een ongeldig formaat wordt onder het accountveld een melding getoond en wordt het verzenden stopgezet. Geef voor een sms-formulier `'tel'` door en roep dan `init('Telefoonnummer', 'Verificatiecode', 'Voer de verificatiecode uit de sms in')` aan.
- `init(account_label, code_label, hint?)` werkt de twee labelregels en de verificatiecode-hint ter plekke bij. Als de hint wordt weggelaten, wordt de vorige hint gewist. Bij wisseling van taal blijven de invoerwaarden, focus en aftelklok behouden.
- `sendCode(account, signal)` ontvangt een string met het e-mailadres of telefoonnummer (zonder voor- of naspaties) en een `AbortSignal`. De functie kan direct het aantal seconden retourneren dat gewacht moet worden, of een `Promise<number>`. De demo retourneert standaard `60`, wat betekent dat na 60 seconden opnieuw kan worden verzonden. Bij een productie-integratie is het aantal seconden dat de server retourneert, leidend.
- Alleen een positief getal start de aftelklok. Een retourwaarde van `0` geeft aan dat er niets is verzonden; bij een foutmelding toont de knop 'Opnieuw proberen'. Tijdens het verzenden toont de knop de [Load](https://webc.site/zh/ui/Load)-animatie. Na een succesvolle verzending worden 'Verzonden' en een [cirkelvormige aftelklok](https://webc.site/zh/ui/Countdown) weergegeven. Door te zweven, aan te raken of met het toetsenbord te focussen, is de hint voor opnieuw verzenden te bekijken. Tijdens het verzenden en de aftelklok kan niet opnieuw worden verzonden. Bij het verwijderen van de component wordt het verzendverzoek geannuleerd.
- Na een succesvolle verzending krijgt het invoerveld voor de verificatiecode de focus. `code.value` is een string en behoudt eventuele nullen aan het begin. Na het wisselen van account of een succesvolle verzending worden de oude verificatiecode en de bijbehorende foutmelding samen gewist. Bij terugkeer naar het oorspronkelijke account wordt de resterende tijd hersteld.
- `unmount()` verwijdert de twee regels, annuleert het verzoek en ruimt de verificatiecode, timer en listeners op.

## Het formulier heeft al een accountinvoerveld

In het voorbeeld is `initSender` de `init`-functie die door dit component wordt geëxporteerd.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Verificatiecode', 'Voer de verificatiecode uit de e-mail in')
```

`account` is een bestaand native invoerveld dat door het formulier wordt beheerd. Door dezelfde `mount` hergebruiken, kan de aftelklok over formulieren heen behouden blijven. Voor inloggen met sms, registratie en het resetten van het wachtwoord worden afzonderlijke verzenders aangemaakt; elk met een eigen onafhankelijke timer.

Bij het combineren van [InputPhone](https://webc.site/zh/ui/InputPhone), gebruik `mount(form, phone.input, phone.number)`. De optionele derde parameter is een functie die de accountstring leest; het verzenden, het detecteren van accountwijzigingen en de aftelklok gebruiken allemaal het volledige nummer dat deze functie retourneert.
