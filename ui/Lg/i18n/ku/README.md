# Materyala bingehîn a şûşeya şil û tokenên sêwiranê

Tokenên yekgirtî yên guherokên dîzaynî û veavakirina CSS ji bo `:root` li seranserî navenda rastê pêşkêş dike, her wiha pola `.Lg` ji bo rûyê şûşeya şil û nîv-zelal; piştgirî dide host ku bi yek klîkê guherokan biveqetîne û mijar û firehiya rûpelê xweşander bike.

## Mînakên bikaranînê

```js
const panel = $div('Lg')
```

## Guhêrbar û şêweyên hundirîn

- Tokenên rengan: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Guherîna rengê rûyê û kalîteya sernavê: `--bg-glass`、`--bg-main`、`--bg-head`、`--sh-head`，her wiha gradyanên ji nû ve bikaranîn ên ku bi awayekî yekgirtî hatine pênasekirin `--bg-ctl`（rûyê şûşeyî yê bişkojkan/hilbijêran）、`--bg-err`（sorê hişyariyê）、`--bg-hint`（rangiya rengê mijarê）、`--bg-lift`/`--bg-lift-hot`（rûyê rengê vekirî yê bilindkirî û dema hoverê）、`--bg-code`（bingeha kodê）; pêkhate rasterast bi `var(--bg-*)` têne referanskirin, êdî her yek ji bo xwe gradyana yedek dinivîse
- Tokenên veavakirinê û rîtmê: `--w-max`（firehiya herî mezin a konteynerê giştî, bi awayê bingehîn `1360px`）、`--pad-x`（mase `24px` / mobîl `16px`）、`--sp-sec`（valahiya jorîn a sernavên beşan `16px` / mobîl `14px`）、`--nav-top`（vekirina jorîn a panela kêlekê ya li jor veqetandî `68px`, di rewşa girtî ya `:root.NavHide` de xweber dibe `16px`）
- Pola şêweyê `.Lg`: paşxaneya şûşeya şil a nîv-zelal, çarçoveya zirav û ronahiya hundirîn a jorîn
