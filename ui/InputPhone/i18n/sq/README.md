# Kutia e hyrjes për numra celularë me kërkim sipas kodit të zonës së vendit ose rajonit

Përdorni [SelectSearch](https://webc.site/zh/ui/SelectSearch) për të filtruar sipas kodit të zonës, emrit të rajonit në gjuhën aktuale, emrit anglisht ose kodit dyshifror të rajonit. Përdorni shigjetat lart-poshtë për të zgjedhur, Enter për të konfirmuar dhe Esc për të anuluar. Mund të ngjitni gjithashtu në fushën e numrit celular një numër të plotë që fillon me shenjën +.

```js
const phone = InputPhone(form)
phone.init('Numri celular')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Numri celular', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Parametri i tretë i `InputPhone(dom, value = '', selected = '')` përcakton rajonin dhe kodin e zonës. Vlera fillestare mund të jetë një numër vendas ose një numër i plotë që fillon me +; numri i plotë ndahet sipas kodit më të gjatë të zonës.
- `init(label, hint?)` përditëson në vend etiketën dhe udhëzimin e numrit celular. Kur ndryshohet gjuha e ndërfaqes, emri i rajonit përditësohet nga `Intl.DisplayNames` i shfletuesit.
- `input` është kutia e hyrjes për numrin vendas. Edhe ndryshimi i kodit të zonës shkakton ngjarjen `input` të kësaj kutie.
- `number()` kthen një varg numri me shenjën + dhe kodin e zonës, duke hequr hapësirat, kllapat dhe lidhësat, por duke ruajtur zeros hyrëse. Nëse kodi i zonës është i pavlefshëm, numri vendas është bosh, përmban karaktere jo-numerike ose numri i përgjithshëm i shifrave tejkalon 15, kthen një varg të bosh. Rregullat e numrave për secilin rajon verifikohen nga pala e biznesit.
- `selection()` kthen një identifikues opsioni të përbërë nga kodi i rajonit dhe kodi i zonës, për shembull `CA+1`. Kur rigjenerohet komponenti, kalimi i kësaj vlere përsëri mundëson dallimin e rajoneve që përdorin të njëjtin kod zone.
- `preference()` kthen identifikuesin e rajonit të zgjedhur; kur ai përcaktohet automatikisht, kthen një varg të bosh. Kur rigjenerohet komponenti, kalimi i kësaj vlere përsëri mundëson ruajtjen e sjelljes së përputhjes automatike.
- `unmount()` mbyll listën rënëse, çlidh lidhjen me ruajtjen dhe heq nyjën, dëgjuesit dhe abonimin ndaj ndryshimeve të gjuhës.

## Kodi i zonës parazgjedhur dhe kujtesa vendore

Nëse nuk specifikohen numri fillestar dhe rajoni, para së gjithash lexohet regjistrimi me të njëjtin emër. Nëse nuk ka regjistrim, përdoret `LANG` i gjuhës aktuale nga [$i18n](https://webc.site/zh/ui/$i18n) dhe përmes [country](https://webc.site/zh/ui/country) përcaktohet rajoni i zakonshëm. Për shembull, `zh` zgjedh +86, `zh-TW` zgjedh +886 dhe `ja` zgjedh +81. Nëse rajoni nuk gjendet në listën e mesazheve SMS, përdoret +86. Vetëm kutitë e boshëta të hyrjes që nuk janë redaktuar ndjekin ndryshimin e gjuhës për të përditësuar kodin e zonës parazgjedhur.

Në mënyrë parazgjedhur, të dhënat nuk lexohen as shkruhen në ruajtjen vendore. Pas thirrjes së `setName('checkout')`, `name`-i i kutisë së hyrjes bëhet `checkout` dhe, përmes [storeBind](https://webc.site/zh/ui/storeBind), në `webc:phone:checkout` ruhen rajoni, kodi i zonës dhe numri vendas të fundit të hyrura. Instancat me të njëjtin emër sinkronizohen brenda të njëjtit faqe dhe fletësh me të njëjtin burim. Fushat e pavarura, si adresa e marrësit dhe kontaktet, duhet të përdorin emra të ndryshëm.

Fshirja e numrit e lë të pandryshuar kodin e zonës. Thirrja e `setName('')` ndalon sinkronizimin, duke ruajtur vlerën aktuale dhe regjistrimet ekzistuese. Numri ruhet në tekst të thjeshtë në shfletues; kur përdoret në pajisje të përbashkëta, ky funksion duhet aktivizuar me kujdes.

## Burimi i kodeve të zonave

Kodat e zonave janë mbledhur sipas [Kodeve ndërkombëtare telefonike të Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) dhe janë plotësuar me [kodin +599 të Karaibeve Holandeze](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) sipas [Listës së destinacioneve të mesazheve SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Lista ruhet lokalisht; mundësia reale për dërgim varet nga aktivizimi i shërbimit të mesazheve SMS.
