# Kutia e hyrjes me etiketë lundruese dhe efekt xhami të lëngshëm

Kuti hyrjeje me etiketë lundruese e realizuar vetëm me CSS. Kur nuk ka hyrje, etiketa qendrore shërben si udhëzim vendmbajtës; pas fokusimit ose kur ekziston përmbajtje, tkurret dhe ngrihet rrjedhshëm si etiketë e sipërme. Gjithashtu eksportohet një funksion i lehtë montimi që, gjatë ndërrimit të gjuhës, përditëson etiketën dhe udhëzimet në vend pa humbur përmbajtjen e hyrjes dhe fokusin.

## Pika kryesore për integrimin

Për montimin nevojitet vetëm kontejneri. Si parazgjedhje krijohet një kuti bosh teksti. `init(label, hint?)` cakton njëherësh etiketën lundruese dhe udhëzimin për fokusimin; vlera e hyrjes, detyrueshmëria dhe gjendja e çaktivizimit kontrollohen drejtpërdrejt përmes kutisë origjinale të hyrjes. Para heqjes së formularit, thirrni `unmount()`.

Për fjalëkalimin mund të përdoret [InputPassword](https://webc.site/zh/ui/InputPassword), ndërsa për kodin e verifikimit [InputCode](https://webc.site/zh/ui/InputCode). Si kutia e fjalëkalimit, ashtu edhe kutia e kodit të verifikimit të lidhur me një llogari ekzistuese, kthejnë `[input, init, unmount]`.

## Shembull përdorimi

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Në një faqe HTML statike mund të shkruhet drejtpërdrejt struktura e mëposhtme për të ripërdorur stilet e thjeshta CSS：

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interfaqe dhe parametra

- `Input(dom, val = '', type = 'text', cls = '')`: monton `<label class="Input">` te `dom` dhe kthen `[ipt, init, unmount]`
- `ipt`：elementi origjinal `<input>`; mund të lexohet ose shkruhet drejtpërdrejt në `.value` ose të vendoset `.disabled = true`
- `init(label, hint?)` përditëson tekstin në vend, duke ruajtur përmbajtjen e hyrjes dhe fokusin. Kur udhëzimi mungon, fshihet udhëzimi i mëparshëm, por ruhet hapësira e nevojshme për kalimin e gjendjeve CSS.
- `unmount()`：çmonton nyjen dhe pastron burimet

## Klasat e stilit dhe shpjegimi i gjendjeve

- `.Input`：kuti hyrjeje standarde me etiketë lundruese dhe efekt xhami të lëngshëm, me lartësi `52px`; mbështet pozicionimin logjik RTL dhe rrethin e ndriçimit gjatë fokusimit me mbivendosje
- `.Input.Sm`：version kompakt me lartësi `42px` dhe kënde rrumbullake `10px`, i përshtatshëm për shiritat e veglave dhe rreshtat e kombinuara të formularëve
- `.Input.Mono`：përmbajtja e hyrjes kalon në shkronjat me hapësirë të barabartë `--font-mono`, ndërsa etiketa mbetet me shkronja të zakonshme pa këmbë
- `.Input.Err`：gjendja e verifikimit të gabimeve; korniza, rrethi i ndriçimit gjatë fokusimit, kursori dhe etiketa lundruese kalojnë të gjitha në të kuq paralajmërues
- `input:disabled`：paraqet automatikisht gjendjen e çaktivizuar me sfond gri gjysmëtransparent dhe kursor të çaktivizuar

## Kutitë e hyrjes të kombinuara

- `.InputStack` rendit vertikalisht kontrollet e formularit, duke bërë që njoftimet e gabimit të shfaqen menjëherë pas kutisë përkatëse të hyrjes. Hapësira ndërmjet tyre mund të ndryshohet me `--input-gap`.
- `.InputRow` i vendos kutinë e hyrjes në rresht me kontrolle si zgjedhësi i kodit të zonës dhe butoni i kodit të verifikimit; kutia e hyrjes zë hapësirën e mbetur.
- `inputAction` importohet si parazgjedhje nga `Input/action.js` dhe përdoret së bashku me [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` kthen `{ input, init, row, button, unmount }`. Përcaktoni klasën e ikonës së butonit, pastaj caktoni emrin e tij për aksesueshmëri dhe sjelljen e klikimit. Shkëputësi i shfaqjes së fjalëkalimit dhe zgjedhësi i datës përdorin të njëjtën strukturë.
- Pasi rreshtit të kombinuar i shtohet `.InputGroup`, njoftimet e gabimit vendosen nën të gjithë rreshtin. Zgjedhësi i kodit të zonës, butoni i kodit të verifikimit dhe shkëputësi i shfaqjes së fjalëkalimit mbeten në vendin e tyre.

## Njoftimet e gabimit

Njoftimi i mëparshëm fshihet gjatë hyrjes. Përmbajtja e plotësuar kontrollohet për formatin kur humbet fokusin; fushat e zbrazëta që janë të detyrueshme njoftohen gjatë dërgimit ose kur thirret `reportValidity()`. Kur disa fusha kanë gabime njëkohësisht, fokusi kthehet te fusha e parë me gabim. Njoftimi lidhet me kutinë e hyrjes përmes `aria-errormessage`, duke ruajtur `aria-describedby` ekzistuese.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Emri i përdoruesit nuk mund të përmbajë @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Emri i përdoruesit')
inputRequired(name)
```

- `inputRequired(input)` e cakton fushën si të detyrueshme. Kur kutitë e zakonshme të tekstit nuk kanë format të personalizuar, ato bllokojnë edhe përmbajtjen plotësisht bosh. Fjalëkalimi i lë të pandryshuara hapësirat e hyra nga përdoruesi.
- `inputValidity(input, message, show?)` përditëson menjëherë verifikimin origjinal dhe kthen njoftimin që shfaqet aktualisht. Përcaktoni `false` gjatë hyrjes për të shtyrë shfaqjen, ose `true` në raste kur njoftimi duhet të shfaqet menjëherë, si zgjedhja e një skedari të gabuar. Kur ndryshohet gjuha, lironi parametrin e tretë për të ruajtur gjendjen e shfaqjes. Një varg bosh fshin gabimin e personalizuar, ndërsa verifikimet origjinale për detyrueshmërinë dhe formatin vazhdojnë të vlejnë.
- `Input` e lidh automatikisht njoftimin. Për kontrollet origjinale të pavarura, pas montimit mund të thirret `const unbind = inputFeedback(input)`, për shembull te zgjedhësi i skedarit të profilit. Para heqjes, thirrni `unbind()`.
- Për rezultatet që përcaktohen nga disa fusha së bashku, mund të përdoret `errorBox('EditError')` për të krijuar një nyje njoftimi në nivel formulari. Formulari shkruan tekstin në të kur ka dështim, ndërsa e zbraz kur përdoruesi hyri sërish ose provon përsëri. Problemet e rrjetit dhe dështimet e ruajtjes nuk e ndryshojnë vlefshmërinë origjinale të fushave.
