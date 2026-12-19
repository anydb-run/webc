# Materyala bingehîn a şûşeya şil û tokenên sêwiranê

Tokenên yekgirtî yên guherokên dîzaynî û veavakirina CSS ji bo `:root` li seranserî navenda rastê pêşkêş dike, her wiha pola `.Lg` ji bo rûyê şûşeya şil û nîv-zelal; piştgirî dide host ku bi yek klîkê guherokan biveqetîne û mijar û firehiya rûpelê xweşander bike.

## Xalên girêdanê

Di deriyê vekirina pêkhateyên camê de, `./ui/Lg/_.js` bînin nav. Rastî konteynerê pola `Lg` zêde bikin, an jî di şêwaza pêkhateyê de guhêrbarên jêrîn bi kar bînin. Sererastkirina mijarê divê li ser konteynerê têkildar bê danîn; qet pêdivî bi tomarkirina fonksiyonên vegerandina JavaScriptê tune ye.

## Mînakên bikaranînê

```js
const panel = $div('Lg')
```

## Îkonên giştî

Bi karhanina `mask-image`, referansa `--ico-chevron` (tîrê xêzî), `--ico-check` (nîşana rast) an `--ico-clear` (paqijkirina goşeyî) bi kar bînin, û `currentColor` bi rengê nivîsê re digere. Tîrê xêzî bi awayê bingehîn ber bi rast ve ye. `scale var(--ico-forward-x) 1` ji bo pêşveçûnê û `scale var(--ico-back-x) 1` ji bo vegerê saz bikin. Alî bi konteynera herî nêzîk a `dir="rtl"` an `dir="ltr"` re digere.

## Guhêrbar û şêweyên hundirîn

- Tokenên rengan: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Guherîna rengê rûyê û kalîteya sernavê: `--bg-glass`、`--bg-main`、`--bg-head`、`--sh-head`，her wiha gradyanên ji nû ve bikaranîn ên ku bi awayekî yekgirtî hatine pênasekirin `--bg-ctl`（rûyê şûşeyî yê bişkojkan/hilbijêran）、`--bg-err`（sorê hişyariyê）、`--bg-hint`（rangiya rengê mijarê）、`--bg-lift`/`--bg-lift-hot`（rûyê rengê vekirî yê bilindkirî û dema hoverê）、`--bg-code`（bingeha kodê）; pêkhate rasterast bi `var(--bg-*)` têne referanskirin, êdî her yek ji bo xwe gradyana yedek dinivîse
- Tokenên veavakirinê û rîtmê: `--w-max`（firehiya herî mezin a konteynerê giştî, bi awayê bingehîn `1360px`）、`--pad-x`（mase `24px` / mobîl `16px`）、`--sp-sec`（valahiya jorîn a sernavên beşan `16px` / mobîl `14px`）、`--nav-top`（vekirina jorîn a panela kêlekê ya li jor veqetandî `68px`, di rewşa girtî ya `:root.NavHide` de xweber dibe `16px`）
- `.Lg` paşxaneya camê şêr a nîv-derbasbar, çarçoveke qelinc û ronahiya jorîn peyda dike.
- `.LgPanel` çarçove, siya û sînordariya pîvana dîmenderê ji bo panela daketî peyda dike. `.LgOption` bi Flex navê vebijarkê û nivîsa alîkar li stûnên cuda hevaheng dike.
- `.LgEllipsis` nivîsa yek-rêzî ya ku ji firehiya berdest derbas dibe wekî xalên paşketî nîşan dide. Dema di konteynera Flex a navbûyî de bê danîn, ji bo dêûbavê ku divê biçûk bibe `min-width: 0` saz bikin.
