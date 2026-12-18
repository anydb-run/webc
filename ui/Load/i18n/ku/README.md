# Animasyona barkirinê ya tenê bi CSS

Pêkhateyeke sivik a animasyona barkirinê ya goşeyî, ku tenê bi şêwazê hatiye çêkirin û li ser bingeha tokenên sêwiranê yên `Lg` ava bûye. Bi awayê bingehîn rengên gewr ên bêalî tê bikaranîn (dikare bi `--c-load` were guhertin), bi awayekî xweber bi mîhengên kêmkirina tevgerê re lihevhatî ye û tu derxistina dema pêkanînê ya JS nahêle.

## Mînakên bikaranînê

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Şîroveya polên şêwazê

- `.Load`: nîşanderê barkirinê yê goşeyî yê bingehîn bi pîvana `24x24px`
- `.Load.Sm`: nîşanderê kompakt bi pîvana `16x16px` ji bo bikaranîna di nav rêzê an bi pîvana bişkojkan
- `.Load.Big`: nîşanderê barkirinê yê berbiçav bi pîvana `36x36px`
- `.LoadBox`: konteynerek cihgir a navendkirî (bilindahiya herî kêm a bingehîn `120px` e), ku bi gelemperî ji bo cihgirtina naveroka asînkron berî ku were girêdan tê bikaranîn
