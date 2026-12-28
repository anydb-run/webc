# Polje za unos broja mobitela s mogućnošću pretraživanja pozivnih brojeva zemalja ili regija

Upotrijebite [SelectSearch](https://webc.site/zh/ui/SelectSearch) za filtriranje prema pozivnom broju, nazivu regije na trenutačnom jeziku, engleskom nazivu ili dvoznamenkastom kodu regije. Odabir obavite tipkama sa strelicama gore-dolje, potvrdite tipkom Enter, a odustanite tipkom Esc. U polje za broj mobitela možete zalijepiti i cijeli broj s predznakom plus.

```js
const phone = InputPhone(form)
phone.init('Broj mobitela')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Broj mobitela', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Treći parametar funkcije `InputPhone(dom, value = '', selected = '')` određuje regiju i pozivni broj. Kao početnu vrijednost možete navesti lokalni broj ili cijeli broj koji počinje znakom +; cijeli se broj razdvaja prema najduljem pozivnom broju.
- `init(label, hint?)` na licu mjesta ažurira oznaku i uputu za broj mobitela. Pri promjeni jezika sučelja naziv regije ažurira se putem preglednikovog `Intl.DisplayNames`.
- `input` je polje za unos lokalnog broja. Promjena pozivnog broja također pokreće događaj `input` u tom polju.
- `number()` vraća niz broja s predznakom plus i pozivnim brojem, uklanjajući razmake, zagrade i crte, ali zadržavajući vodeće nule. Vraća prazan niz ako je pozivni broj nevaljan, lokalni broj prazan, sadržava nenumerijske znakove ili ukupno ima više od 15 znamenki. Pravila za brojeve pojedinih regija provjerava poslovna strana.
- `selection()` vraća oznaku opcije sastavljenu od koda regije i pozivnog broja, primjerice `CA+1`. Ako se ta vrijednost prenese prilikom ponovnog montiranja, omogućuje razlikovanje regija koje dijele isti pozivni broj.
- `preference()` vraća odabranu oznaku regije, a pri automatskom zaključivanju vraća prazan niz. Ako se ta vrijednost prenese prilikom ponovnog montiranja, zadržava se ponašanje automatskog podudaranja.
- `unmount()` zatvara padajući popis, prekida veze s pohranom te uklanja čvorove, slušatelje i pretplate na promjene jezika.

## Zadani pozivni broj i lokalno pamćenje

Ako nisu navedeni početni broj ni regija, najprije se čita zapis s istim nazivom. Ako takav zapis ne postoji, upotrebljava se trenutačni jezik `LANG` iz [$i18n](https://webc.site/zh/ui/$i18n) te se putem [country](https://webc.site/zh/ui/country) zaključuje često korištena regija. Primjerice, za `zh` odabire se +86, za `zh-TW` +886, a za `ja` +81. Ako regija nije navedena u popisu SMS-ova, upotrebljava se +86. Samo prazno, neuređeno polje za unos prati promjenu jezika i mijenja zadani pozivni broj.

Zadano se ne čita niti piše u lokalnu pohranu. Nakon poziva `setName('checkout')` polje za unos ima `name` `checkout`, a putem [storeBind](https://webc.site/zh/ui/storeBind) u `webc:phone:checkout` bilježe se posljednje unesene regija, pozivni broj i lokalni broj. Instancije s istim nazivom sinhroniziraju se unutar iste stranice i kartica istog podrijetla. Nezavisna polja, poput podataka za primatelja i kontakata, trebaju imati različite nazive.

Izbrisivanje broja zadržava pozivni broj. Poziv `setName('')` prekida sinhronizaciju, ali zadržava trenutačnu vrijednost i postojeće zapise. Broj se u pregledniku sprema kao običan tekst, pa ga treba oprezno omogućiti na uređajima koje koriste više osoba.

## Izvor pozivnih brojeva

Pozivni brojevi sastavljeni su na temelju [Aliyunovih međunarodnih telefonskih kodova](https://help.aliyun.com/zh/sms/product-overview/dialing-codes), uz dopunu [pozivnog broja +599 za Nizozemsku Antilu](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) prema [popisu odredišta SMS-poruka](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Popis se sprema lokalno, a stvarni opseg slanja ovisi o aktiviranju usluge SMS-a.
