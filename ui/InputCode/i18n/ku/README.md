# Ketana koda piştrastkirinê û demjimêra paşve ji bo ji nû ve şandinê

`webc add InputCode` bimeşînin. Pêkhateyek du qada ketinê ji bo hesab û koda piştrastkirinê ve girêdide û di carekê de du rêz nivîsan saz dike.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-name', 'Koda piştrastkirinê', 'Ji kerema xwe koda piştrastkirinê ya di e-nameyê de binivîse')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` bi xweber e-nameyê bi kar tîne û hesab mecbûrî ye. Heke form şaş be, li binê hesabê hişyariyek tê nîşandan û şandin tê rawestandin. Ji bo formê SMSê `'tel'` derbas bikin, paşê `init('Hejmara telefonê', 'Koda piştrastkirinê', 'Ji kerema xwe koda piştrastkirinê ya di SMSê de binivîse')` bang bikin.
- `init(account_label, code_label, hint?)` her du etîketan û hişyarîya koda piştrastkirinê li cihê wan nû dike. Heke hişyarî neyê diyarkirin, hişyarîya berê tê paqijkirin. Dema ziman tê guhertin, nirxên ketinê, fokus û demjimêra paşve tên parastin.
- `sendCode(account, signal)` rêzika e-name an hejmara telefonê ya valahiyên serê û dawî yên wê hatine rakirin û `AbortSignal` werdigire. Dikare rasterast hejmara saniyeyên bendê vegerîne an jî `Promise<number>` vegerîne. Di nimûneyê de bi xweber `60` tê vegerandin, yanî piştî 60 saniyan şandina ji nû ve tê destûrdayîn. Di pêkanîna fermî de hejmara saniyan a ji serverê vegerayî ya rast e.
- Tenê hejmarên erênî demjimêra paşve dest pê dikin. Vegerandina `0` nîşan dide ku tiştek nehatiye şandin; dema xeletiyek tê avêtin, bişkojk hişyarîya ji nû ve ceribandinê nîşan dide. Di dema şandinê de bişkojk animasyona [Load](https://webc.site/zh/ui/Load) nîşan dide; piştî şandina bi serkeftî, nivîsa「Hat şandin」 û [demjimêra paşve ya xelekî](https://webc.site/zh/ui/Countdown) tê nîşandan. Bi hilkişandina mouseyê, têkiliya sivik an jî fokuskirina bi klavyeyê dikare hişyarîya ji nû ve şandinê were dîtin. Di dema şandinê û demjimêra paşve de şandina dubare ne mimkun e. Dema pêkhate tê rakirin, daxwaza şandinê tê rawestandin.
- Piştî şandina bi serkeftî, fokus diçe qada ketina koda piştrastkirinê. `code.value` rêzeke e û sifirên destpêkê diparêze. Dema hesab tê guhertin an jî şandin bi serkeftî qediya, koda piştrastkirinê ya berê û hişyarîya xeletiya têkildar bi hev re tên paqijkirin. Dema vegerîna li ser hesabê berê, dema mayî tê vegerandin.
- `unmount()` her du rêzan radike, daxwazê betal dike û koda piştrastkirinê, demker û guhdarîyan paqij dike.

## Dema ku di formê de jixwe qada ketina hesabê hebe

Di nimûneyê de `initSender` ew `init` e ku ji vê pêkhateyê tê derxistin.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Koda piştrastkirinê', 'Ji kerema xwe koda piştrastkirinê ya di e-nameyê de binivîse')
```

`account` qada ketinê ya xwezayî ya heyî ye ku ji aliyê formê ve tê rêvebirin. Bi bikaranîna heman `mount` demjimêra paşve dikare di navbera forman de were parastin. Ji bo têketina bi SMSê, qeydkirinê û ji nû ve danîna şîfreyê her yek şanderekî cuda were afirandin û her yek demjimêra xwe ya serbixwe hebe.

Dema ku bi [InputPhone](https://webc.site/zh/ui/InputPhone) re tê kombîn kirin, `mount(form, phone.input, phone.number)` bi kar bînin. Parametreya sêyem a bijarte fonksiyonek e ku rêzika hesabê dixwîne; şandin, kontrolkirina guhertinên hesabê û demjimêra paşve hemû hejmara temam a ku ew vegerîne bi kar tînin.
