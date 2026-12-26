# Kombineer rekeninginstellings op aanvraag

Skep die instellingsblad met `init(load)` en `push` velde in die volgorde waarin hulle vertoon word. Elke instans word afsonderlik gekonfigureer; velde wat nie bygevoeg is nie, word nie vertoon nie. Die minimum konfigurasie benodig net een veld.

```js
const settings = init(load).push(nameField(rename))
```

Wanneer die instellingsblad oopgemaak word, word eers `Load` vertoon; sodra die profiel gereed is, word die oorsig gewys. Die kieslys en die verwyderingsbevestigingsvenster word eers gelaai wanneer die kontaklys oopgemaak word; tydens laai word `Load` vertoon. Die ooreenstemmende selfoonnommer-invoer, verifikasiëringskode, wagwoord of beeldbesnoeiingskomponent word eers gelaai wanneer die redigeerblad betree word. Tydens die wag kan daar teruggegaan word; laat resultate sal nie die huidige blad oorskryf nie.

Die 「Bestaande profielfoto」-skakelaar in die demo word gebruik om die twee ingange, oplaai en besnoi, te vergelyk. As dit afgeskakel en weer aangeskakel word, word die laas gestoorde profielfoto herstel. Die skakelaar beïnvloed net die demo; by integrasie bepaal die profielfoto-adres in die profiel die vertoonstatus.

## Kombineer velde

`push(...field_li)` gee dieselfde monteerfunksie terug en ondersteun kettingaanroepe. Wanneer velde bygevoeg word terwyl die blad oop is, word bestaande invoer en die verifikasiëringskode-aftelling behou.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` is die `init` van [Auth](https://webc.site/zh/ui/Auth). Jy kan ook direk `const unmount = settings(dom, uid, onSaved, onBack)` aanroep. Wanneer `onBack` deurgegee word, vertoon die tuisblad 'n terugknoppie. Na suksesvolle stoor word die opsionele `onSaved` aangeroep om die eksterne rekeninglys te laat hernu. Roep `unmount()` aan wanneer die blad verlaat word.

## Redigeringstipe

- Wanneer daar geen profielfoto is nie, word 「Profielfoto」 vertoon. Klik op die teks of potlood om direk 'n prent te kies. Indien daar reeds 'n profielfoto is, klik op die prent of potlood om na [ImgCrop](https://webc.site/zh/ui/ImgCrop) te gaan, waar jy dit kan hersnyp of vervang. Die profielfoto word eers na stoor bygewerk.
- Die gebruikersnaam word met [InlineEdit](https://webc.site/zh/ui/InlineEdit) ter plekke geredigeer. Druk Enter om te stoor en Esc om te kanselleer.
- Wagwoord en kontakbesonderhede word op afsonderlike bladsye geredigeer. Terugkeer gooi ongestoorde inhoud weg. Die instellings-tuisblad vertoon slegs die hoof-e-posadres en hoofselfoonnommer.

## Data laai

`load(uid, signal)` gee `[gebruikersnaam, lys e-posadresse, lys selfoonnommers, profielfoto-adres, of 'n wagwoord reeds ingestel is]` terug. Elke kontakbesonderheid is `[waarde, of dit die hoofitem is]`. Elke soort kontakbesonderheid het een hoofitem; 'n leë lys word met `[]` voorgestel, en 'n ontbrekende profielfoto met 'n leë tekenreeks. Moenie die wagwoord teruggee nie.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` is die gebruiker-ID van die reël waardeur die instellings oopgemaak is, en kan van die huidige rekening verskil. Die bediener moet volgens hierdie ID die aanmeldstatus en bedieningsregte controleer. 'n Mislukte laai kan hernuts word; wanneer jy die instellingsbladsy verlaat, word die laai gekanselleer en vertraagde resultate geïgnoreer.

## Bewaar profiel

Die ruekroep kan direk 'n resultaat teruggee of 'n Promise. Behalwe oplaai en strookkode stuur, gee 'n suksesvolle stoor `1` terug, 'n weiering gee `0` terug, en 'n uitsondering word direk gewerp. By mislukking word die invoer behou. Gedurende die stoor is herhaalde indiening verbode. Na teruggang of die sluiting van die dialoogvenster gaan reeds aangevraagde operasies voort met uitvoering; op sukses word steeds 'n eksterne herhalingskennis gegee.

- `rename(uid, name)` stoor die gebruikernaam met voor- en agterruimtelêers uitgemaak, wat ooreenstem met die vertoonnaam in die rekeninglys.
- `upload(uid, file)` ontvang 'n geredekteerde 512 × 512 PNG-lêer. By sukses word 'n vertoonbare profielfoto-adres teruggegee; by misluk 'n leë string. Gebruik `avatarField(upload, renderAvatar)` om die profielfoto-vertoning aanpasbaar te maak; `renderAvatar(dom, url)` gee 'n verwyderingsroutines terug. Die profielfoto-adres moet deur 'n kanvas gelees kan word. As die vertoonwaarde 'n bronidentifisering is, kan 'n derde parameter `source(value, container)` oorgegee word om 'n leesbare prentadres terug te gee.
- Die vierde parameter van `avatarField(upload, renderAvatar, source, min_size)` kan die minimum snyrand op die oorspronklike prent spesifiseer. Standaard word 256 pixels behou by 'n 2-voudige vertoning. Met verstek-vertoon kan dit geskryf word as `avatarField(upload, undefined, undefined, 320)`. By mislukking van prentde-kodering of onvoldoende afmeting kan nie gestoor word nie.
- `changePassword(uid, current, next)` verander die wagwoord. Tydens die eerste wagwoord-instelling is `current` 'n leë string. Die koppelvlak verifieer die nuwe wagwoord twee keer, en die bediener verifieer die huidige en nuwe wagwoorde.

## Verskeie e-posse en foonnommers

Beide soorte kontakmetodes deel dieselfde bedienings. Die eerste tik op die potlood voeg direk by. Wanneer daar reeds rekords is, tik op die potlood om die bestuurslys oop te maak; die plustekenknoppie onderaan kan gebruik word om meer rekords by te voeg. Elke rekord kan geredigeer word. Die spyskaart vir ander items kan dit as hoofitem instel of die verwydering bevestig. Om die hoofitem te verwyder, stel eers ’n ander as hoofitem in.

- `send(uid, value, signal)` stuur ’n verifikasiekode na ’n nuwe e-pos- of selfoonnommer en gee die wagtyd vir herstuur in sekondes terug. Mislukte stuur genereer ’n uitsondering. Kansellasie van die redigering staak die stuur. Selfoonnommers sluit die internasionale landkode in, byvoorbeeld `+8613900000000`.
- `save(uid, previous, value, code)` verifieer en voeg ’n kontakmetode by of vervang dit. By byvoeging is `previous` ’n leë string, en die eerste item word outomaties die hoofitem. By vervanging word die oorspronklike hoofitemstatus behou.
- `primary(uid, value)` stel die gespesifiseerde waarde as die enigste hoofitem van daardie tipe in. Die oorspronklike hoofitem word as ’n gewone item behou.
- `remove(uid, value)` verwyder ’n item wat nie as hoofitem ingestel is nie.

## Uitbreiding

`settings.push(customField)` voeg ’n pasgemaakte komponent by. `customField(dom, uid, profile, onSaved, open)` ontvang die monteringknoppunt, gebruikers-ID, huidige profiel, opdateringsaanroepfunksie en ’n funksie om ’n subbladsy oop te maak. Die komponent kan [EditRow](https://webc.site/zh/ui/EditRow) saamstel; nadat die stoor suksesvol is, roep dit `onSaved?.()` aan en gee dit ’n ontkoppelingsfunksie terug om sy eie aanhoorders en hulpbronne vry te stel.

Roep `open(view)` aan om na ’n subbladsy oor te stap. `view(body, setTitle, back)` monteer inhoud binne `body`, roep `setTitle(text)` aan om die titel op te dateer en gee ’n ontkoppelingsfunksie terug. Roep `back()` aan wanneer die stoor geluk het of gekanselleer is. Vir bladsye met meer as een vlak kan `open(view, previous)` gebruik word om te spesifiseer hoe die vorige bladsy herbou word; indien weggelaat, keer dit na die instellings-tuisbladsy.
