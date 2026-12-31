# Redaktojeni dhe ruajeni në rreshtin origjinal

Në anën e majtë shfaqen emri i fushës dhe vlera aktuale; për vlerat e zbrazëta shfaqet vetëm emri i fushës. Klikoni lapsin për të zgjeruar formularin, shtypni Enter për të ruajtur ose Esc për të anuluar. Validimi i fushave trajtohet nga [Input](https://webc.site/zh/ui/Input). Kur dërgimi refuzohet ose lind një përjashtim në kërkesë, shfaqet një njoftim mbi butonat e veprimit dhe drafti ruhet për përpjekje të mëtejshme.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Qyteti')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Qyteti ku ndodhet', 'Ju lutemi, shkruani emrin e qytetit')
```

- `EditRow(dom, value, editor, onSaved?, render?)` merr vargun aktual dhe redaktorin. Në mënyrë të parazgjedhur shfaqet si tekst; mund të shfaqni gjithashtu avatarë ose përmbajtje të tjera përmes `render(dom, value)`, duke kthyer një funksion opsional pastrimi.
- `editor(form, value)` kthen `[fusha e parë e hyrjes, submit, unmount]`. Gjatë dërgimit thirret `submit()`; në rast sukses kthen vargun e ri të shfaqjes, në rast refuzimi kthen `null`, ndërsa në rast përjashtimi e hedh drejtpërdrejt. Mbështet dërgimin asinkron; në rast dështimi, hyrjet ruhen.
- `init(title, invalid?, action?)` përditëson emrin e fushës, mesazhin e refuzimit dhe njoftimin me ikonë, duke ruajtur përmbajtjen që po redaktohet. Edhe butonat e jashtëm mund të thërrasin `start(button)` për të filluar redaktimin.
- Në rast sukses, thirret `onSaved(value)`. Thirrja e `unmount()` pastron formularin dhe përmbajtjen e shfaqur; ruajtjet e dërguara tashmë vazhdojnë t'i njoftojnë thirrësit.

## Përdorimi i veçantë i rreshtit të shfaqjes dhe formularit

- `editLine(dom, onEdit, pos?)` kthen rreshtin e shfaqjes. Thirrja e `init(title, value, action)` përditëson tekstin. `leading`-i në anën e majtë mund të lidhë një avatar, ndërsa `current` shfaq vlerën aktuale. Lapsi përdor [Pop](https://webc.site/zh/ui/Pop) për të shfaqur udhëzime veprimi, me pozicionin e parazgjedhur në anën e majtë. Klikimi mbi lapsin thërret `onEdit`, ndërsa largimi nga faqja thërret `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` ngarkon formularin brenda kontejnerit të përcaktuar dhe kthen `[init, unmount]`. Thirrja e `init(invalid)` vendos mesazhin e refuzimit. Redaktori mund të marrë një parametr të tretë për butonin e ruajtjes; përpara se përmbajtja të jetë gati, vendoset `disabled`.
- Kur ndryshoni vetëm një rresht të shkurtër teksti, mund të përdorni drejtpërdrejt [InlineEdit](https://webc.site/zh/ui/InlineEdit).
