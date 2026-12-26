# Polje za vnos telefonske številke s iskanjem po telefonskih kodah držav in območij

Uporabite [SelectSearch](https://webc.site/zh/ui/SelectSearch) za filtriranje po telefonski kodi, imenu območja v trenutnem jeziku, angleškem imenu ali dvomestni kodi države. Za izbiro uporabite tipki za navzgor in navzdol, za potrditev Enter, za preklic pa Esc. V polje za telefonsko številko lahko tudi prilepite celotno številko z začetnim znakom plus.

```js
const phone = InputPhone(form)
phone.init('Telefonska številka')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Telefonska številka', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')`: tretji parameter določi območje in telefonsko kodo. Kot začetno vrednost lahko navedete lokalno številko ali celotno številko, ki se začne z znakom +; celotna številka se razdeli po najdaljši telefonski kodi.
- `init(label, hint?)` na mestu posodobi oznako in namig telefonske številke. Ob preklopu jezika vmesnika se ime območja posodobi prek brskalnikovega `Intl.DisplayNames`.
- `input` je polje za vnos lokalne številke. Tudi preklop telefonske kode sproži dogodek `input` tega polja.
- `number()` vrne niz s telefonsko številko, ki vključuje začetni plus in telefonsko kodo, pri čemer odstrani presledke, oklepaje in vezaje, vendar ohrani začetne ničle. Če je telefonska koda neveljavna, lokalna številka prazna, vsebuje neštevilčne znake ali skupno presega 15 števk, vrne prazen niz. Pravila za številke posameznih območij preverja poslovna stran.
- `selection()` vrne oznako možnosti, sestavljeno iz kode države in telefonske kode, na primer `CA+1`. Če to vrednost ponovno posredujete ob ponovni priponi, lahko razlikujete med območji, ki uporabljajo isto telefonsko kodo.
- `preference()` vrne oznako izbranega območja; ob samodejni določitvi vrne prazen niz. Če to vrednost ponovno posredujete ob ponovni priponi, lahko ohranite samodejno ujemanje.
- `unmount()` zapre spustni seznam, prekine vezavo shrambe in odstrani vozlišče, poslušalce ter naročnino na jezik.

## Privzeta telefonska koda in lokalno pomnjenje

Če začetne številke in območja ni določeno, se najprej prebere zapis z enakim imenom. Če zapisa ni, se uporabi trenutni jezik `LANG` iz [$i18n](https://webc.site/zh/ui/$i18n) in prek [country](https://webc.site/zh/ui/country) določi pogosto uporabljano območje. Na primer za `zh` se izbere +86, za `zh-TW` +886, za `ja` pa +81. Če območja ni na seznamu SMS-ov, se uporabi +86. Privzeto telefonsko kodo ob preklopu jezika spremlja samo prazno polje za vnos, ki še ni bilo urejeno.

Privzeto se lokalna shramba ne bere niti vanjo ne piše. Po klicu `setName('checkout')` ima polje za vnos ime `checkout`, vnos nedavno izbranega območja, telefonske kode in lokalne številke pa se prek [storeBind](https://webc.site/zh/ui/storeBind) shrani v `webc:phone:checkout`. Primerki z istim imenom se sinhronizirajo med istimi stranmi in zavihki z enakim izvorom. Za neodvisna polja, kot sta naslovnik in kontakt, je treba uporabiti različna imena.

Izbris številke ohrani telefonsko kodo. Klic `setName('')` ustavi sinhronizacijo, vendar ohrani trenutno vrednost in obstoječe zapise. Številke se v brskalniku shranjujejo kot navadno besedilo, zato jih je na skupnih napravah treba omogočiti previdno.

## Vir telefonskih kod

Telefonske kode so bile zbrane na podlagi [mednarodnih telefonskih kod Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) in dopolnjene s [seznama destinacij SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) s [kodo nizozemske Karibije +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26). Seznam je shranjen lokalno, dejanski obseg pošiljanja pa je odvisen od tega, katera območja so vključena v storitev SMS.
