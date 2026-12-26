# Qutiya têketinê ya şûşeya şil a bi etîketên herikbar

Qutiya têketinê ya bi etîketên herikbar ku bi tenê bi CSS hatiye pêkanîn; dema tu tişt nehatiye têketin, etîket di navendê de wekî nîşana cihgir xuya dike, û dema quti were fokuskirin an naverok hebe, bi awayekî nerm biçûk dibe û ber bi jor ve bilind dibe û dibe etîketeke jorîn; herwiha fonksiyoneke sivik a girêdanê tê derxistin, da ku dema ziman were guhertin, etîket û nîşan li cihê xwe nûve bibin bêyî ku naveroka têketinê û fokus winda bibin.

## Xalên girêdanê

Ji bo montajê tenê konteyner pêwîst e. Bihêvî qutiyeke nivîsê ya vala tê çêkirin. `init(label, hint?)` carekê etîketa herikbar û nîşandana fokusê saz dike; nirxa têketinê, rewşa mecbûrî û bêçalakkirin rasterast bi qutiya têketinê ya xwemalî tên kontrolkirin. Berî ku form were rakirin, `unmount()` bixebitînin.

Ji bo şîfreyê dikarin [InputPassword](https://webc.site/zh/ui/InputPassword) bikar bînin, ji bo koda piştrastkirinê jî [InputCode](https://webc.site/zh/ui/InputCode) bikar bînin. Hem qutiya şîfreyê hem jî qutiya koda piştrastkirinê ya bi hesabekî heyî ve girêdayî, `[input, init, unmount]` vedigerînin.

## Mînakên bikaranînê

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

Di rûpelên HTML-ê yên statîk de jî dikare avahiya jêrîn rasterast were nivîsîn da ku şêweyên tenê-CSS ji nû ve bên bikaranîn:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Navgîn û parametreyan

- `Input(dom, val = '', type = 'text', cls = '')`: li `dom`ê `<label class="Input">` montaj dike û `[ipt, init, unmount]` vedigerîne.
- `ipt`: hêmana bingehîn a `<input>` e; dikare rasterast bi xwendin û nivîsandina `.value` an bi danîna `.disabled = true` were kontrolkirin
- `init(label, hint?)` nivîsê li cihê xwe nû dike, lê naveroka têketinê û fokusê diparêze. Dema nîşandan tê paşguhkirin, nîşandana berê tê paqijkirin û valahiya ku ji bo guherandina rewşa CSS-ê pêwîst e tê parastin.
- `unmount()`: girêdana nodeyê betal dike û paqijiyê dike

## Şiroveya klasên şêweyê û rewşan

- `.Input`: qutiya têketinê ya şûşeya şil a herikbar bi bilindahiya standard a `52px` e; cihgirtina li gorî lojîka RTL û haloja fokusê ya dema hoverê piştgirî dike
- `.Input.Sm`: kompakt e, bi bilindahiya `42px` û goşeyên gozel ên `10px`; ji bo pola amûran û rêzên kombînekirî yên formê guncaw e
- `.Input.Mono`: naveroka têketinê diguhere bo tîpên bi firehiya wekhev ên `--font-mono`, lê etîket bi tîpên asayî yên bê-serif dimîne
- `.Input.Err`: rewşa kontrola xeletiyê; çarçove, haloja fokusê, kursor û etîketê herikbar hemû bi rengê sor ê hişyariyê diguherin
- `input:disabled`: bi xweber paşxaneya gewr a nîv-zelal û kursora bêkar a rewşa bêkar nîşan dide

## Qutiyên têketinê yên kombînekirî

- `.InputStack` kontrolên formê bi awayekî stûnî rêz dike, da ku nîşandana xeletiyê rasterast piştî qutiya têketinê ya têkildar xuya bibe. Dûrahiyê dikarin bi `--input-gap` biguherînin.
- `.InputRow` qutiya têketinê bi kontrolên wek hilbijartina koda welatê û bişkoka koda piştrastkirinê re li kêlek hev nîşan dide; qutiya têketinê cihê mayî dagir dike.
- `inputAction` ji `Input/action.js` wek standard tê importkirin û bi [Btn](https://webc.site/zh/ui/Btn) re tê bikaranîn. `inputAction(dom, icon, value?, type?, cls?)` `{ input, init, row, button, unmount }` vedigerîne. Navê klaseya îkona bişkoyê derbas bikin, paşê navê aksesîbîlîteyê û tevgera klîkê ji bo bişkoyê saz bikin. Veguhêrgerê nîşandana şîfreyê û hilbijêrê dîrokê her du jî heman avahiyê bi kar tînin.
- Piştî ku `.InputGroup` li rêza kombînekirî tê zêdekirin, nîşandana xeletiyê li binê tevahiya rêzê tê danîn. Koda welatê, bişkoka koda piştrastkirinê û veguhêrgerê nîşandana şîfreyê li cihê xwe dimînin.

## Nîşandana xeletiyê

Dema têketinê nîşandana berê tê veşartin. Piştî ku ji qutiyê derkeve, naveroka tê dagirtin ji aliyê formata wê ve tê kontrolkirin; qutiyeke vala ya mecbûrî dema şandinê an jî dema `reportValidity()` tê xebitandin tê nîşandan. Dema gelek qad bi hev re xelet bin, fokus vedigere qada yekem a xelet. Nîşandan bi `aria-errormessage` ve bi qutiya têketinê tê girêdan û `aria-describedby` ya heyî tê parastin.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Navê bikarhêner nikare @ dihewîne' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Navê bikarhêner')
inputRequired(name)
```

- `inputRequired(input)` rewşa mecbûrî saz dike. Dema ku qutiyeke asayî ya nivîsê formata kesane tune be, naveroka tenê vala jî tê astengkirin. Di şîfreyê de valahiyên ku bikarhêner têketine tên parastin.
- `inputValidity(input, message, show?)` kontrola xwemalî ya rastbûnê yekser nû dike û nîşandana niha xuya bûyî vedigerîne. Dema têketinê `false` derbas bikin da ku nîşandan were derengxistin; di rewşên wek hilbijartina dosyeyeke xelet de ku nîşandana yekser pêwîst e, `true` derbas bikin. Dema ziman tê guhertin, parametreya sêyem paşguh bikin da ku rewşa nîşandanê were parastin. Zincîreke vala xeletiya kesane paqij dike, lê kontrolên xwemalî yên mecbûrî û formata hîn jî kar dikin.
- `Input` nîşandanê bixweber dide girêdan. Ji bo kontrolên xwemalî yên serbixwe, piştî montajê dikarin `const unbind = inputFeedback(input)` bixebitînin; wek nimûne, ji bo hilbijêrê dosyeya wêneyê profîlê. Berî rakirinê `unbind()` bixebitînin.
- Ji bo encameke ku bi gelek qadan re tê diyarkirin, dikarin bi `errorBox('EditError')` girêdanek nîşandana asta formê biafirînin. Form dema têkçûnê nivîsê tê de dinivîse û dema nû têketin an dubarekirinê wê paqij dike. Pirsgirêkên torê û têkçûna tomarkirinê bandorê li rewşa rastbûna xwemalî ya qadan nakin.
