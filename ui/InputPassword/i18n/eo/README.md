# Eniga kaso, en kiu oni povas vidi la pasvorton

Rulu `webc add InputPassword`. La komponanto reuzas la flosantan etikedon kaj la originan enigan kaseton de [Input](https://webc.site/zh/ui/Input). Klaku la okulikon dekstre por ŝanĝi inter vidigebo kaj kaŝado; la eniga valoro kaj la kursora pozicio restas.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nova pasvorto', 'Bonvolu enigi novan pasvorton')
```

- `InputPassword(dom, value?, cls?)` defaŭlte kaŝas la pasvorton; la komenca valoro estas malplena. `cls` subtenas `Sm`, `Err` kaj aliajn [stilojn de Input](https://webc.site/zh/ui/Input).
- Ensaldito defaŭlte uzas `current-password`. Dum registrado aŭ pasvorta restarigo, metu `input.autocomplete` al `new-password`.
- `init(label, hint?)` unufoje ĝisdatigas la etikedon kaj la fokusan indikon; se la indiko estas preterlasita, la malnova indiko estas forigita. Oni povas voki ĝin en la `$i18n`-revenfunkcio. La ekrangleŝtan tekston de la vidbutono la komponanto mem ĝisdatigas.
- Kiam oni metas `input.disabled = true`, la vidbutono estas kaŝita. Vokante `unmount()`, oni malplenigas la pasvorton kaj forigas la nodon kaj aŭskultilojn.
