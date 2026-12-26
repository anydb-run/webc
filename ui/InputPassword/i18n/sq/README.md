# Kuti e hyrjes ku mund të shihet fjalëkalimi

Ekzekutoni `webc add InputPassword`. Komponenti ripërdor etiketën lundruese dhe kutinë e hyrjes natyrese të [Input](https://webc.site/zh/ui/Input). Klikoni ikonën e syrit në të djathtë për të alternuar mes shfaqjes dhe fshehjes, duke ruajtur vlerën e hyrjes dhe pozicionin e treguesit.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Fjalëkalim i ri', 'Ju lutemi, futni fjalëkalimin e ri')
```

- `InputPassword(dom, value?, cls?)` si parazgjedhje e fsheh fjalëkalimin; vlera fillestare është bosh. `cls` mbështet stilet `Sm`, `Err` etj. të [Input](https://webc.site/zh/ui/Input).
- Hyrrja përdor si parazgjedhje `current-password`. Gjatë regjistrimit ose rivendosjes së fjalëkalimit, caktoni `input.autocomplete` në `new-password`.
- `init(label, hint?)` përditëson njëherësh etiketën dhe udhëzimin për fokusin; nëse udhëzimi lëhet bosh, ai i mëparshëm hiqet. Mund të thirret brenda kthyeshes së `$i18n`. Tekstin për lexuesin e ekranit të butonit të shikimit, komponenti e përditëson vetë.
- Kur vendosni `input.disabled = true`, butoni i shikimit fshehet. Thirrja e `unmount()` zbraz fjalëkalimin, heq nyjën dhe dëgjuesit.
