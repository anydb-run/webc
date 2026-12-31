# Berresteko kodea sartzea eta berridazteko kontrarreloa

Exekutatu `webc add InputCode`. Osagai batek kontuaren eta berresteko kodearen bi sarrera-kutxak muntatzen ditu, eta aldi berean bi testu-lerro ezartzen ditu.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Posta elektronikoa', 'Berresteko kodea', 'Sartu mehatsean jasotako berresteko kodea')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` funtzioak posta elektronikoa erabiltzen du lehenetsiz, eta kontua nahitaezkoa da. Formatu okerra bada, kontuaren azpian abisua erakusten da eta bidalketa geldiarazten da. SMS formularioetarako, pasatu `'tel'` eta gero deitu `init('Telefono-zenbakia', 'Berresteko kodea', 'Sartu SMSan jasotako berresteko kodea')`.
- `init(account_label, code_label, hint?)` funtzioak bi lerroko etiketak eta berresteko kodearen iradokizuna bere lekuan eguneratzen ditu. Iradokizuna falta bada, aurrekoa garbitzen da. Hizkuntza aldatzean, sarrera-balioak, fokua eta kontrarreloa mantentzen dira.
- `sendCode(account, signal)` funtzioak hasierako eta amaierako zuriuneak kendutako posta elektronikoaren edo telefono-zenbakiaren katea eta `AbortSignal` bat jasotzen ditu. Zuzenean itzuli daiteke itxaron beharreko segundo kopurua, edo `Promise<number>` bat. Adibideak lehenetsiz `60` itzultzen du, hau da, 60 segundora berridaztea baimentzen du. Benetako integrazioan, zerbitzaritik itzulitako segundo kopurua hartu behar da erreferentziatzat.
- Zenbaki positiboek bakarrik abiarazten dute kontrarreloa. `0` itzultzeak ez dela ezer bidali adierazten du; errorea jaurtiten bada, botoiak berriz saiatzeko abisua erakusten du. Bidaltzean, botoiak [Load](https://webc.site/zh/ui/Load) animazioa erakusten du; arrakastaz bidali ondoren, «Bidalia» eta [eraztun-formako kontrarreloa](https://webc.site/zh/ui/Countdown) erakusten ditu. Saguaz gainditzean, ukitu bidez edo teklatuaren bidez fokuratzean, berridazteko abisua ikus daiteke. Bidaltzean eta kontrarreloan zehar, ezin da berriz bidali. Osagaia deskargatzean, bidalketa-eskaera bertan behera geratzen da.
- Arrakastaz bidali ondoren, fokua berresteko kodearen sarrera-kutxara lekualdatzen da. `code.value` katea da, eta hasierako zeroak mantentzen ditu. Kontua aldatzean edo bidalketa arrakastaz amaitzean, aurreko berresteko kodea eta dagokion errore-abisua garbitzen dira. Jatorrizko kontura itzultzean, gainerako denbora berreskuratzen da.
- `unmount()` funtzioak bi lerroak deskargatzen ditu, eskaera bertan behera uzten du eta berresteko kodea, denboragailua eta entzuleak garbitzen ditu.

## Formularioak kontu-sarrera-kutxa bat badu dagoeneko

Adibidean, `initSender` osagai honetatik esportatutako `init` funtzioa da.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Berresteko kodea', 'Sartu mehatsean jasotako berresteko kodea')
```

`account` dagoeneko existitzen den sarrera-kutxa natiboa da, eta formularioak kudeatzen du. `mount` bera berrerabiliz, kontrarreloa formularioen artean mantendu daiteke. SMS bidezko saioa, erregistroa eta pasahitzaren berreskuratzea bakoitzak bidalketa-eragile bat sortzen du, eta denak independenteki neurtzen dute denbora.

[InputPhone](https://webc.site/zh/ui/InputPhone) osagaiarekin konbinatzean, erabili `mount(form, phone.input, phone.number)`. Hirugarren parametro aukeratsua kontuaren katea irakurtzeko funtzioa da; bidalketan, kontu-aldaketak egiaztatzean eta kontrarreloan, funtzio horrek itzulitako zenbaki osoa erabiltzen da.
