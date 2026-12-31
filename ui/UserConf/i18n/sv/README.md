# Kombinera kontoinställningar efter behov

Skapa inställningssidan med `init(load)` och `push`-fält i visningsordning. Varje instans konfigureras oberoende; fält som inte har lagts till visas inte. Minimal konfiguration kräver endast ett fält.

```js
const settings = init(load).push(nameField(rename))
```

När inställningssidan öppnas visas först `Load`. När datan är redo visas översikten. Menyn och raderingsbekräftelsen laddas först när kontaktlistan öppnas; under laddning visas `Load`. Komponenterna för mobilnummer, verifieringskod, lösenord eller bildbeskärning laddas först när redigeringssidan öppnas. Under väntan kan man gå tillbaka; försenade resultat skriver inte över den aktuella sidan.

Växeln "Finns redan profilbild" i demonstrationen används för att jämföra uppladdnings- och beskärningsingångarna. Stängs den och sedan öppnas den igen återställs den senast sparade profilbilden. Växeln påverkar endast demonstrationen; vid integration bestäms visningsstatusen av profilbildens adress i datan.

## Kombinera fält

`push(...field_li)` returnerar samma monteringsfunktion och stöder kedjor. Fält som läggs till medan sidan är öppen bevarar befintliga inmatningar och nedräkningen för verifieringskoder.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` är `init` för [Auth](https://webc.site/zh/ui/Auth). Du kan också anropa `const unmount = settings(dom, uid, onSaved, onBack)` direkt. Om `onBack` skickas med visas en tillbakaknapp på startsidan. Efter lyckad sparing anropas den valfria `onSaved` för att meddela externa komponenter att uppdatera kontolistan. Anropa `unmount()` när sidan lämnas.

## Redigeringslägen

- Vid frånvarande profilbild visas "Profilbild". Klicka på texten eller pennikonen för att direkt välja en bild. När en profilbild redan finns klickar man på bilden eller pennikonen för att öppna [ImgCrop](https://webc.site/zh/ui/ImgCrop), där man kan beskära om eller byta bild. Profilbilden uppdateras först efter sparning.
- Användarnamnet redigeras på plats med [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter sparar, Esc avbryter.
- Lösenord och kontaktuppgifter redigeras på separata sidor. Vid återgång kasseras ofärdigt innehåll. Inställningarnas startsida visar endast huvudeposten och huvudmobilnumret.

## Läs in data

`load(uid, signal)` returnerar `[användarnamn, e-postlistan, mobilnummerlistan, profilbildsadress, om lösenord är inställt]`. Varje kontaktuppgift är `[värde, om huvudpost]`. För varje kontakttyp finns exakt en huvudpost; tom lista skrivs `[]` och frånvarande profilbild som tom sträng. Returnera inte lösenordet.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` är användar-ID:t för den rad som öppnade inställningarna och kan skilja sig från det aktuella kontot. Servern ska kontrollera inloggningsstatus och behörigheter utifrån detta ID. Vid misslyckad laddning kan försöket upprepas; när inställningssidan lämnas avbryts laddningen och försenade resultat ignoreras.

## Spara data

Callback-funktionen kan returnera resultatet direkt eller ett Promise. Förutom uppladdning och sändning av verifieringskod returneras `1` vid lyckad sparing, `0` vid avslag, undantag kastas vid anropsfel. Vid misslyckande bevaras inmatningen. Flerfaldig insändning är förbjuden under sparning. Efter att ett popup-fönster stängts eller återgått fortsätter redan insända åtgärder att exekveras; vid lyckad slutföring meddelas externa komponenter fortfarande om att uppdatera.

- `rename(uid, name)` sparar användarnamnet med inledande och avslutande blanksteg borttagna, motsvarande det visade namnet i kontolistan.
- `upload(uid, file)` tar emot en beskuren PNG-fil på 512 × 512 pixlar. Vid lyckad uppladdning returneras en visningsbar profilbildsadress; vid misslyckande en tom sträng. Använd `avatarField(upload, renderAvatar)` för att anpassa profilbildens visning; `renderAvatar(dom, url)` returnerar en avmonteringsfunktion. Profilbildens adress måste kunna läsas av en canvas. Om visningsvärdet är en resursidentifierare kan en tredje parameter `source(value, container)` skickas för att returnera en läsbar bildadress.
- Den fjärde parametern i `avatarField(upload, renderAvatar, source, min_size)` anger den minsta beskärningskanten på originalbilden. Standard är att behålla 256 pixlar vid 2×-visning. Vid användning av standardrendering kan det skrivas `avatarField(upload, undefined, undefined, 320)`. Om bilden inte kan avkodas eller storleken är otillräcklig går sparningen inte igenom.
- `changePassword(uid, current, next)` ändrar lösenordet. Vid första lösenordsinställningen är `current` en tom sträng. Gränssnittet bekräftar det nya lösenordet två gånger; servern validerar både det nuvarande och det nya lösenordet.

## Flera e-postadresser och mobilnummer

Båda kontaktuppgiftstyperna använder samma åtgärder. Vid första klicket på pennikonen läggs en post till direkt. När det redan finns poster öppnas en hanteringslistning via pennikonen, där plusknappen nere i listan kan användas för att lägga till fler. Varje post kan redigeras. I menyn för övriga poster kan man markera en som huvudpost eller bekräfta borttagning. För att ta bort en huvudpost måste först en annan post göras till huvudpost.

- `send(uid, value, signal)` skickar en verifieringskod till en ny e-postadress eller ett nytt mobilnummer och returnerar antalet sekunder man måste vänta innan ny sändning. Vid misslyckad sändning kastas ett undantag. Sändningen avbryts om redigeringen avbryts. Mobilnummer ska innehålla landskod, t.ex. `+8613900000000`.
- `save(uid, previous, value, code)` validerar och lägger till eller ersätter en kontaktuppgift. Vid tillägg är `previous` en tom sträng och den första posten blir automatiskt huvudpost. Vid ersättning behålls den ursprungliga huvudpoststatusen.
- `primary(uid, value)` gör det angivna värdet till den enda huvudposten för den typen. Den tidigare huvudposten behålls som vanlig post.
- `remove(uid, value)` tar bort en icke-huvudpost.

## Utökning

`settings.push(customField)` lägger till en anpassad komponent. `customField(dom, uid, profile, onSaved, open)` tar emot monteringsnoden, användar-ID:t, aktuell data, en uppdateringscallback och en funktion för att öppna en underordnad sida. Komponenten kan kombinera [EditRow](https://webc.site/zh/ui/EditRow); efter lyckad sparing anropas `onSaved?.()`, och en avmonteringsfunktion returneras för att frigöra komponentens egna lyssnare och resurser.

Anropa `open(view)` för att gå till en underordnad sida. `view(body, setTitle, back)` monterar innehåll i `body`, `setTitle(text)` uppdaterar titeln, och funktionen returnerar en avmonteringsfunktion. `back()` anropas vid lyckad sparning eller avbrytning. För flernivåssidor kan `open(view, previous)` användas för att ange hur föregående sida ska återuppbyggas; om det utelämnas återgår man till inställningarnas startsida.
