# Qutiya têketinê ya şûşeya şil a bi etîketên herikbar

Qutiya têketinê ya bi etîketên herikbar ku bi tenê bi CSS hatiye pêkanîn; dema tu tişt nehatiye têketin, etîket di navendê de wekî nîşana cihgir xuya dike, û dema quti were fokuskirin an naverok hebe, bi awayekî nerm biçûk dibe û ber bi jor ve bilind dibe û dibe etîketeke jorîn; herwiha fonksiyoneke sivik a girêdanê tê derxistin, da ku dema ziman were guhertin, etîket û nîşan li cihê xwe nûve bibin bêyî ku naveroka têketinê û fokus winda bibin.

## Mînakên bikaranînê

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

Di rûpelên HTML-ê yên statîk de jî dikare avahiya jêrîn rasterast were nivîsîn da ku şêweyên tenê-CSS ji nû ve bên bikaranîn:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Navgîn û parametreyan

- `Input(dom, val = '', type = 'text', cls = '')`: li `dom`ê `<label class="Input">` digirêîne û `[ipt, set, unmount]` vedigerîne
- `ipt`: hêmana bingehîn a `<input>` e; dikare rasterast bi xwendin û nivîsandina `.value` an bi danîna `.disabled = true` were kontrolkirin
- `set(label, hint?)`: naveroka etîketê ya herikbar li cihê xwe nûve dike; dema `hint` were derbas kirin, nîşana duyemîn a fokusê jî bi hev re tê nûvekirin (heke neyê derbas kirin an nirx vala be, bi xweber `' '` tê parastin da ku guherîna rewşa CSS-ê were teşwîqkirin)
- `unmount()`: girêdana nodeyê betal dike û paqijiyê dike

## Şiroveya klasên şêweyê û rewşan

- `.Input`: qutiya têketinê ya şûşeya şil a herikbar bi bilindahiya standard a `52px` e; cihgirtina li gorî lojîka RTL û haloja fokusê ya dema hoverê piştgirî dike
- `.Input.Sm`: kompakt e, bi bilindahiya `42px` û goşeyên gozel ên `10px`; ji bo pola amûran û rêzên kombînekirî yên formê guncaw e
- `.Input.Mono`: naveroka têketinê diguhere bo tîpên bi firehiya wekhev ên `--font-mono`, lê etîket bi tîpên asayî yên bê-serif dimîne
- `.Input.Err`: rewşa kontrola xeletiyê; çarçove, haloja fokusê, kursor û etîketê herikbar hemû bi rengê sor ê hişyariyê diguherin
- `input:disabled`: bi xweber paşxaneya gewr a nîv-zelal û kursora bêkar a rewşa bêkar nîşan dide
