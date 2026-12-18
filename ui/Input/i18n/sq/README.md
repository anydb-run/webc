# Kutia e hyrjes me etiketë lundruese dhe efekt xhami të lëngshëm

Kuti hyrjeje me etiketë lundruese e realizuar vetëm me CSS. Kur nuk ka hyrje, etiketa qendrore shërben si udhëzim vendmbajtës; pas fokusimit ose kur ekziston përmbajtje, tkurret dhe ngrihet rrjedhshëm si etiketë e sipërme. Gjithashtu eksportohet një funksion i lehtë montimi që, gjatë ndërrimit të gjuhës, përditëson etiketën dhe udhëzimet në vend pa humbur përmbajtjen e hyrjes dhe fokusin.

## Shembull përdorimi

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Në një faqe HTML statike mund të shkruhet drejtpërdrejt struktura e mëposhtme për të ripërdorur stilet e thjeshta CSS：

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interfaqe dhe parametra

- `Input(dom, val = '', type = 'text', cls = '')`：monton `<label class="Input">` te `dom` dhe kthen `[ipt, set, unmount]`
- `ipt`：elementi origjinal `<input>`; mund të lexohet ose shkruhet drejtpërdrejt në `.value` ose të vendoset `.disabled = true`
- `set(label, hint?)`：përditëson në vend tekstin e etiketës lundruese; kur kalohet `hint`, përditëson njëkohësisht udhëzimin dytësor pas fokusimit (nëse nuk kalohet ose është vlerë bosh, ruhet automatikisht `' '` për të aktivizuar ndryshimin e gjendjes në CSS)
- `unmount()`：çmonton nyjen dhe pastron burimet

## Klasat e stilit dhe shpjegimi i gjendjeve

- `.Input`：kuti hyrjeje standarde me etiketë lundruese dhe efekt xhami të lëngshëm, me lartësi `52px`; mbështet pozicionimin logjik RTL dhe rrethin e ndriçimit gjatë fokusimit me mbivendosje
- `.Input.Sm`：version kompakt me lartësi `42px` dhe kënde rrumbullake `10px`, i përshtatshëm për shiritat e veglave dhe rreshtat e kombinuara të formularëve
- `.Input.Mono`：përmbajtja e hyrjes kalon në shkronjat me hapësirë të barabartë `--font-mono`, ndërsa etiketa mbetet me shkronja të zakonshme pa këmbë
- `.Input.Err`：gjendja e verifikimit të gabimeve; korniza, rrethi i ndriçimit gjatë fokusimit, kursori dhe etiketa lundruese kalojnë të gjitha në të kuq paralajmërues
- `input:disabled`：paraqet automatikisht gjendjen e çaktivizuar me sfond gri gjysmëtransparent dhe kursor të çaktivizuar
