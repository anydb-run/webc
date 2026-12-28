# Invoer van verifikasiekode en aftelling vir herstuur

Voer `webc add InputCode` uit. Een komponent koppel twee invoervakke vir die rekening en verifikasiekode, en stel twee reëls teks in een keer in.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-pos', 'Verifikasiekode', 'Voer asseblief die verifikasiekode uit die e-pos in')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` gebruik standaard e-pos; die rekening is verplig. Onjuiste formaat word onder die rekening aangedui en verstuur word gestaak. Vir ’n SMS-formulier gee `'tel'` aan en roep daarna `init('Selfoonnommer', 'Verifikasiekode', 'Voer asseblief die verifikasiekode uit die SMS in')` aan.
- `init(account_label, code_label, hint?)` werk die twee etikette en die verifikasiekode-aansporing ter plekke by. Weggelate aansporing wis die vorige. Taalwisseling behou invoerwaarde, fokus en aftelling.
- `sendCode(account, signal)` ontvang ’n e-posadres of selfoonnommer met begin- en eindspasiëring verwyder, saam met ’n `AbortSignal`. Kan direk die wagsekondes teruggee of ’n `Promise<number>`. Die demo gee standaard `60` terug, d.w.s. herstuur is eers na 60 sekondes toegelaat. By formele integrasie word die sekondegetal wat die bediener teruggee, gebruik.
- Slegs positiewe getalle begin die aftelling. `0` beteken niks is verstuur nie; ’n fout genereer ’n herprobeerboodskap op die knoppie. Terwyl verstuur word, wys die knoppie die [Load](https://webc.site/zh/ui/Load)-animasie. Ná sukses word "Gestuur" en die [ringvormige aftelling](https://webc.site/zh/ui/Countdown) vertoon. Hang, ligte aanraking of sleutelbordfokus wys die herstuuraansporing. Tydens verstuur en aftelling kan nie herhaal word nie. Onkoppel van die komponent stuit die verstuurversoek.
- Ná suksesvolle verstuur word die verifikasiekode-invoervak gefokus. `code.value` is ’n tekenreeks en behou nullen aan die begin. Rekeningwisseling of suksesvolle verstuur wis die ou kode en ooreenstemmende foutaansporing saam. Terugkeer na die oorspronklike rekening herstel die oorblywende tyd.
- `unmount()` ontkoppel die twee reëls, kanselleer die versoek en skoonmaak kode, timer en aanhoorlys.

## Die formulier het reeds ’n rekening-invoervak

In die voorbeeld is `initSender` die `init` wat deur hierdie komponent geëksporteer word.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Verifikasiekode', 'Voer asseblief die verifikasiekode uit die e-pos in')
```

`account` is ’n bestaande inheemse invoervak, bestuur deur die formulier. Hergebruik van dieselfde `mount` behou die aftelling tussen vorme. SMS-aanmelding, registrasie en wagwoordherstel skep elk ’n afsonderlike afstuurder met onafhanklike aftelling.

By kombinasie met [InputPhone](https://webc.site/zh/ui/InputPhone), gebruik `mount(form, phone.input, phone.number)`. Die opsionele derde parameter is ’n leesfunksie vir die rekeningtekenreeks; verstuur, rekeningveranderingsopsporing en aftelling gebruik almal die volledige nommer wat dit teruggee.
