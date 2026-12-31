# Casetă de introducere a numărului de telefon cu căutare după prefixul național sau regional

Folosiți [SelectSearch](https://webc.site/zh/ui/SelectSearch) pentru a filtra după prefix, denumirea regiunii în limba curentă, denumirea în engleză sau codul regional de două cifre. Selectați cu săgețile sus/jos, confirmați cu Enter și anulați cu Esc. Puteți, de asemenea, să lipiți în câmpul de număr de telefon un număr complet care începe cu semnul plus.

```js
const phone = InputPhone(form)
phone.init('Număr de telefon')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Număr de telefon', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Al treilea parametru al funcției `InputPhone(dom, value = '', selected = '')` specifică regiunea și prefixul. Valoarea inițială poate fi un număr local sau un număr complet care începe cu +; numerele complete sunt împărțite în funcție de cel mai lung prefix.
- `init(label, hint?)` actualizează pe loc eticheta și textul de ajutor al numărului de telefon. La schimbarea limbii interfeței, denumirea regiunii este actualizată prin `Intl.DisplayNames` al browserului.
- `input` este caseta de introducere a numărului local. Schimbarea prefixului declanșează, de asemenea, evenimentul `input` al acestei casete.
- `number()` returnează șirul numeric cu semnul plus și prefixul, eliminând spațiile, parantezele și cratimele, dar păstrând zerourile inițiale. Returnează un șir gol dacă prefixul este invalid, numărul local este gol, conține caractere non-digitale sau are în total mai mult de 15 cifre. Regulile numerice pentru fiecare regiune sunt validate de către partea responsabilă de business.
- `selection()` returnează un identificator de opțiune format din codul regiunii și prefix, de exemplu `CA+1`. La reatașare, transmiterea acestei valori permite distingerea regiunilor care partajează același prefix.
- `preference()` returnează identificatorul regiunii selectate; la deducerea automată, returnează un șir gol. La reatașare, transmiterea acestei valori permite păstrarea comportamentului de potrivire automată.
- `unmount()` închide meniul derulant, anulează legătura cu stocarea și elimină nodul, ascultătorii și abonarea la schimbările de limbă.

## Prefix implicit și memorare locală

Dacă nu sunt specificate un număr inițial și o regiune, se citește cu prioritate înregistrarea cu același nume. În lipsa unei înregistrări, se utilizează `LANG` al limbii curente din [$i18n](https://webc.site/zh/ui/$i18n) pentru a deduce regiunea frecvent utilizată prin [country](https://webc.site/zh/ui/country). De exemplu, pentru `zh` se alege +86, pentru `zh-TW` se alege +886, iar pentru `ja` se alege +81. Dacă regiunea nu se află în lista de mesaje SMS, se utilizează +86. Doar o casetă de introducere goală, needitată, va urma schimbarea limbii pentru a adopta prefixul implicit.

În mod implicit, stocarea locală nu este citită sau scrisă. După apelarea `setName('checkout')`, `name`-ul casetei de introducere devine `checkout`, iar prin [storeBind](https://webc.site/zh/ui/storeBind) se înregistrează în `webc:phone:checkout` ultima regiune, prefix și număr local introduse. Instanțele cu același nume se sincronizează între aceeași pagină și tab-urile de pe aceeași sursă. Câmpurile independente, cum ar fi destinatarul și contactele, ar trebui să utilizeze nume diferite.

Ștergerea numărului păstrează prefixul. Apelarea `setName('')` oprește sincronizarea, păstrând valoarea curentă și înregistrările existente. Numerele sunt stocate în text clar în browser; activați această funcție cu prudență pe dispozitivele partajate.

## Sursa prefixelor

Prefixele sunt organizate pe baza [codurilor telefonice internaționale Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) și completate cu [prefixul +599 pentru Caraibele Olandeze](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26), conform [listei de destinații pentru mesaje SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Lista este stocată local; disponibilitatea reală pentru trimitere depinde de serviciul de mesagerie activat.
