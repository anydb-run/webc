# Telefoonnummerveld met zoekbare land- of regio-codes

Gebruik [SelectSearch](https://webc.site/zh/ui/SelectSearch) om te filteren op landcode, de regionaam in de huidige taal, de Engelse naam of de tweecijferige landcode. Selecteer met de pijltjestoetsen omhoog en omlaag, bevestig met Enter en annuleer met Esc. U kunt ook een volledig nummer met plusteken in het telefoonnummerveld plakken.

```js
const phone = InputPhone(form)
phone.init('Telefoonnummer')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Telefoonnummer', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- De derde parameter van `InputPhone(dom, value = '', selected = '')` specificeert de regio en landcode. De beginwaarde kan een lokaal nummer zijn of een volledig nummer dat met een + begint; een volledig nummer wordt op basis van de langste landcode opgesplitst.
- `init(label, hint?)` werkt het label en de hint van het telefoonnummer ter plekke bij. Bij het wisselen van de interface-taal worden de regiornamen bijgewerkt via de `Intl.DisplayNames` van de browser.
- `input` is het invoerveld voor het lokale nummer. Het wisselen van de landcode activeert eveneens het `input`-event van dit invoerveld.
- `number()` geeft een nummerstring met plusteken en landcode terug, zonder spaties, haakjes en koppeltekens, maar met behoud van voorloopnullen. Als de landcode ongeldig is, het lokale nummer leeg is, er niet-cijfertekens voorkomen of het totaal aantal cijfers meer dan 15 bedraagt, wordt een lege string teruggegeven. De nummerregels per regio worden door de zakelijke partij gevalideerd.
- `selection()` geeft een optie-identificator terug, samengesteld uit de regiocode en de landcode, bijvoorbeeld `CA+1`. Wanneer deze waarde bij opnieuw koppelen wordt meegegeven, kunnen regio's met een gedeelde landcode van elkaar worden onderscheiden.
- `preference()` geeft de geselecteerde regio-identificator terug; bij automatische afleiding wordt een lege string teruggegeven. Wanneer deze waarde bij opnieuw koppelen wordt meegegeven, blijft het automatische matchingsgedrag behouden.
- `unmount()` sluit het vervolgkeuzemenu, heft de opslagkoppeling op en verwijdert de knooppunten, eventlisteners en taalabbonnementen.

## Standaardlandcode en lokaal geheugen

Wanneer geen beginnummer en regio zijn opgegeven, wordt bij voorkeur de gelijknamige record gelezen. Bij afwezigheid van een record wordt de huidige taal `LANG` van [$i18n](https://webc.site/zh/ui/$i18n) gebruikt om via [country](https://webc.site/zh/ui/country) de meest gebruikelijke regio af te leiden. Zo wordt voor `zh` +86 gekozen, voor `zh-TW` +886 en voor `ja` +81. Als de regio niet in de sms-lijst voorkomt, wordt +86 gebruikt. Alleen een ongebewerkt leeg invoerveld volgt de taalwisseling voor de standaardlandcode.

Standaard wordt er niets gelezen of geschreven in de lokale opslag. Nadat `setName('checkout')` is aangeroepen, is de `name` van het invoerveld `checkout`. Via [storeBind](https://webc.site/zh/ui/storeBind) worden de laatst ingevoerde regio, landcode en het lokale nummer geregistreerd onder `webc:phone:checkout`. Instanties met dezelfde naam worden gesynchroniseerd binnen dezelfde pagina en tussen tabbladen met dezelfde herkomst. Onafhankelijke velden zoals ontvanger en contactpersoon moeten een andere naam gebruiken.

Het wissen van het nummer behoudt de landcode. Door `setName('')` aan te roepen stopt de synchronisatie, terwijl de huidige waarde en bestaande records behouden blijven. Nummers worden in platte tekst in de browser opgeslagen; wees op gedeelde apparaten terughoudend met het inschakelen hiervan.

## Oorsprong van landcodes

De landcodes zijn samengesteld op basis van de [Alibaba Cloud-internationale telefoniecodes](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) en aangevuld met de [Nederlands-Caribische landcode +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) uit de [lijst met sms-bestemmingslanden](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). De lijst wordt lokaal opgeslagen; de daadwerkelijke verzendbaarheid hangt af van de geactiveerde sms-dienst.
