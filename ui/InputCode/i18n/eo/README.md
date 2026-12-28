# Enigo de kontrolkodo kaj retrokalkulo por re-sendo

Rulu `webc add InputCode`. Unu komponanto montas du enigkasiojn, unu por la konto kaj unu por la kontrolkodo, kaj en unu alvoko agordas la tekston de ambaŭ linioj.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Retpoŝto', 'Kontrolkodo', 'Bonvolu enigi la kontrolkodon el la retpoŝta mesaĝo')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` defaŭte uzas retpoŝton; la konto estas deviga. Se la formato estas malĝusta, averto aperas sub la konto kaj la sendado ĉesas. Por SMS-formularo transdonu `'tel'`, poste alvoku `init('Telefonnumero', 'Kontrolkodo', 'Bonvolu enigi la kontrolkodon el la SMS-mesaĝo')`.
- `init(account_label, code_label, hint?)` ĝisdatigas surloke la etikedojn de la du linioj kaj la indikon pri la kontrolkodo. Se la indiko estas preterlasita, la malnova indiko forigas. Ŝanĝo de lingvo konservas la enigitajn valorojn, la fokuson kaj la retrokalkulon.
- `sendCode(account, signal)` ricevas retpoŝan adreson aŭ telefonnumeron sen ĉirkaŭaj spacoj, kiel ĉenon, kaj `AbortSignal`. Ĝi povas rekte redoni la nombron de atendindaj sekundoj aŭ redoni `Promise<number>`. La demonstraĵo defaŭlte redonas `60`, do post 60 sekundoj re-sendo estas permesata. En produktiva enmeto la de la servilo redonita nombro de sekundoj decidas.
- Nur pozitiva nombro startigas la retrokalkulon. Redono de `0` signifas, ke nenio estis sendita; se eraro estas ĵetita, la butono proponas provon denove. Dum sendado la butono montras la animacion de [Load](https://webc.site/zh/ui/Load); post sukcesa sendado ĝi montras «Sendite» kaj [ringan retrokalkulon](https://webc.site/zh/ui/Countdown). Per supermeto, tuŝo aŭ klavara fokuso oni povas vidi la indikon por re-sendo. Dum sendado kaj dum la retrokalkulo ne eblas sendi denove. Malmontado de la komponanto ĉesas la sendopeton.
- Post sukcesa sendado la fokuso iras al la enigkasio por la kontrolkodo. `code.value` estas ĉeno, kiu konservas la komencajn nulojn. Kiam la konto ŝanĝiĝas aŭ la sendado sukcesas, la malnova kontrolkodo kaj la koncerna erara averto estas forigitaj kune. Reirante al la origina konto, la restanta tempo estas reakirita.
- `unmount()` malmontas ambaŭ liniojn, ĉesas la peton kaj purigas la kontrolkodon, la tempigilon kaj la aŭskultantojn.

## La formularo jam havas enigkasion por la konto

En la ekzemplo `initSender` estas la funkcio `init` eksportita de ĉi tiu komponanto.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Kontrolkodo', 'Bonvolu enigi la kontrolkodon el la retpoŝta mesaĝo')
```

`account` estas ekzistanta natura enigkasio, administrata de la formularo. Reuzante la saman `mount`, oni povas konservi la retrokalkulon tra formularoj. Por SMS-ensaluto, registrado kaj restarigo de pasvorto oni kreas apartajn sendilojn, kiuj ĉiuj havas sendependan tempokalkulon.

Kombinte kun [InputPhone](https://webc.site/zh/ui/InputPhone), uzu `mount(form, phone.input, phone.number)`. La opcia tria parametro estas funkcio por legi la kontan ĉenon; sendado, kontrolado de ŝanĝoj en la konto kaj la retrokalkulo ĉiuj uzas la kompletan numeron redonitan de ĝi.
