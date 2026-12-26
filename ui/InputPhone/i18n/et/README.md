# Otsitav telefoninumbri sisestusväli riigi või piirkonna maakoodi järgi

Kasuta [SelectSearch](https://webc.site/zh/ui/SelectSearch), et filtreerida maakoodi, praeguses keeles piirkonna nime, ingliskeelse nime või kahekohalise piirkonnakoodi järgi. Valimiseks kasuta üles- ja allanoolt, kinnitamiseks Enterit ja tühistamiseks Esc-klahvi. Samuti võid telefoninumbri väljale kleepida + märgiga täisnumbri.

```js
const phone = InputPhone(form)
phone.init('telefoninumber')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('telefoninumber', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` kolmas parameeter määrab piirkonna ja maakoodi. Algväärtuseks võib sisestada kohaliku numbri või + märgiga täisnumbri; täisnumbri jagatakse pikima maakoodi järgi.
- `init(label, hint?)` uuendab telefoninumbri silti ja vihjet kohapeal. Kasutajaliidese keele vahetamisel uuendab piirkonna nime brauseri `Intl.DisplayNames`.
- `input` on kohaliku numbri sisestusväli. Maakoodi vahetamine käivitab ka selle sisestusvälja `input`-sündmuse.
- `number()` tagastab + märgi ja maakoodiga numbri stringi, eemaldades tühikud, sulgud ja sidekriipsud, kuid säilitades algava nulli. Kehtetu maakoodi, tühja kohaliku numbri, mittenumbriliste märkide või kokku üle 15 numbri korral tagastatakse tühi string. Numbrite kohalikud reeglid kontrollib teenusepakkuja.
- `selection()` tagastab piirkonnakoodist ja maakoodist koosneva valikuidentifikaatori, näiteks `CA+1`. Selle väärtuse tagasisaatmine uuesti ühendamisel võimaldab eristada piirkondi, mis kasutavad ühist maakoodi.
- `preference()` tagastab valitud piirkonna identifikaatori; automaatse kindlaksmääramise korral tagastatakse tühi string. Selle väärtuse tagasisaatmine uuesti ühendamisel võimaldab säilitada automaatse sobitamise käitumist.
- `unmount()` sulgeb rippmenüü, lõpetab salvestuse sidumise ning eemaldab sõlmed, kuulajad ja keelejälgimise.

## Vaikemaakood ja kohalik mälu

Kui algset numbrit ja piirkonda ei ole määratud, loetakse eelistusega samanimelist salvestust. Salvestuse puudumisel kasutatakse [$i18n](https://webc.site/zh/ui/$i18n) praegust keelt `LANG` ning tavalist piirkonda otsitakse [country](https://webc.site/zh/ui/country) abil. Näiteks `zh` korral valitakse +86, `zh-TW` korral +886 ja `ja` korral +81. Kui piirkonda SMS-nimekirjas ei leidu, kasutatakse +86. Ainult redigeerimata tühi sisestusväli järgib keele vahetamisel vaikemaakoodi.

Vaikimisi kohalikku salvestust ei loeta ega kirjutata. Pärast `setName('checkout')` kutsumist on sisestusvälja `name` väärtuseks `checkout` ning [storeBind](https://webc.site/zh/ui/storeBind) kaudu salvestatakse `webc:phone:checkout` kohta viimati sisestatud piirkond, maakood ja kohalik number. Samanimelised instantsid sünkroonitakse ühel lehel ja samast päritolust pärinevates vahelehtedes. Seda ei tohiks kasutada iseseisvate väljade, nagu saaja ja kontaktide, jaoks; neile tuleks kasutada erinevaid nimesid.

Numbri tühjendamisel säilib maakood. `setName('')` kutse peatab sünkroonimise, kuid säilitab praeguse väärtuse ja olemasolevad salvestused. Number salvestatakse brauseris tavalistekstina, mistõttu tuleb seda ühise seadme puhul kasutades teha ettevaatlikult.

## Maakoodide allikad

Maakoodid on koostatud [Alibaba Cloudi rahvusvaheliste telefonikoodide](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) põhjal ning täiendatud [SMS-i sihtkohtade loendi](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) alusel [Hollandi Kariibi maakoodiga +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26). Nimekiri salvestatakse kohalikult; tegelik saatmisvõimalus sõltub SMS-teenuse aktiveerimisest.
