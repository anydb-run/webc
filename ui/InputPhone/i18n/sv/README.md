# Inmatningsfält för mobilnummer med sökbara lands- eller regionsnummer

Använd [SelectSearch](https://webc.site/zh/ui/SelectSearch) för att filtrera efter landsnummer, regionsnamn på det aktuella språket, engelskt namn eller tvåsiffrigt regionkod. Välj med piltangenterna, bekräfta med Enter och avbryt med Esc. Du kan också klistra in ett komplett nummer med plustecken i mobilnummerfältet.

```js
const phone = InputPhone(form)
phone.init('Mobilnummer')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Mobilnummer', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Den tredje parametern i `InputPhone(dom, value = '', selected = '')` anger region och landsnummer. Startvärdet kan vara ett lokalt nummer eller ett komplett nummer inledande med +; kompletta nummer delas upp enligt det längsta landsnumret.
- `init(label, hint?)` uppdaterar etiketten och hjälptexten för mobilnumret på plats. När gränssnittsspråket byts uppdateras regionsnamnet via webbläsarens `Intl.DisplayNames`.
- `input` är inmatningsfältet för det lokala numret. Även ett byte av landsnummer utlöser `input`-händelsen i fältet.
- `number()` returnerar en sträng med plustecken och landsnummer, utan mellanslag, parenteser och bindestreck, men med inledande nollor bevarade. Om landsnumret är ogiltigt, det lokala numret är tomt, numret innehåller icke-siffror eller det totala antalet siffror överstiger 15, returneras en tom sträng. Nummerregler per region valideras av verksamhetsparten.
- `selection()` returnerar en optionsidentifierare bestående av regionkod och landsnummer, till exempel `CA+1`. Skickas detta värde tillbaka vid ommontering kan regioner som delar samma landsnummer särskiljas.
- `preference()` returnerar den valda regionsidentifieraren; vid automatisk härledning returneras en tom sträng. Skickas detta värde tillbaka vid ommontering bevaras det automatiska matchningsbeteendet.
- `unmount()` stänger rullgardinsmenyn, tar bort lagringskopplingen samt nod, lyssnare och språkprenumeration.

## Standardlandsnummer och lokal lagring

Om varken startnummer eller region anges läses först en post med samma namn. Finns ingen post används det aktuella språket `LANG` från [$i18n](https://webc.site/zh/ui/$i18n) för att via [country](https://webc.site/zh/ui/country) härleda en vanlig region. Till exempel väljs +86 för `zh`, +886 för `zh-TW` och +81 för `ja`. Om regionen inte finns med i SMS-listan används +86. Endast ett tomt, oredigerat inmatningsfält följer språkbytet och ändrar standardlandsnumret.

Som standard läses eller skrivs ingen data till lokal lagring. Efter anrop av `setName('checkout')` blir inmatningsfältets `name` `checkout`, och via [storeBind](https://webc.site/zh/ui/storeBind) sparas den senast angivna regionen, landsnumret och det lokala numret i `webc:phone:checkout`. Instanser med samma namn synkroniseras inom samma sida och mellan flikar med samma ursprung. Oberoende fält som mottagare och kontakter bör använda olika namn.

Att rensa numret behåller landsnumret. Anrop av `setName('')` stoppar synkroniseringen men behåller det aktuella värdet och befintliga poster. Numret sparas i klartext i webbläsaren – var försiktig med att aktivera detta på delade enheter.

## Källa till landsnummer

Landsnumren har sammanställts utifrån [Alibabas internationella telefonkoder](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) och kompletterats med [Nederländska Karibiens landsnummer +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) enligt [listan över SMS-destinationer](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Listan sparas lokalt; den faktiska sändningsbarheten beror på vilka SMS-tjänster som är aktiverade.
