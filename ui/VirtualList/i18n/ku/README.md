# VirtualList Lîsteya virtual

Bi temamkirina `Scroll`, lîsteyên dirêj li gorî qada dîtinê tên renderkirin; rêzbûn û rêzên torî yên bi heman bilindahî tên piştgirîkirin. Nîşandana deh hezar tomar dihewîne.

`VirtualList(view, list, estimate, render, grid = false)` `{ init, reveal, unmount }` vedigerîne.

- `view` ji hêla `scrollView(inner)` ve tê dayîn; `list` hêmana ku vebijêran dihewîne ye, bi gelemperî jixwe `inner` e.
- `estimate` bilindahiya texmînî ya her rêzê ye, bi yekeya pîkselê, bêyî valahiya torê. Ji bo tora pirstûnî `grid = true` bide.
- `render(start, end)` hêmanên zarok ên rasterast bi awayekî hevdem nû dike; navber destpêkê dihewîne, dawî na. Dema klîkê, rêzeza herêmî bi `start` re zêde bike.
- `init(count)` piştî guherîna daneyan cihê nûve dike. Heta 32 hêmanan hemû rasterast tên renderkirin.
- `reveal(index, block)` xwe digihîne hêmana diyarkirî; bi xweber tenê ew qas dizivire ku pêwîst e, an jî `'center'` bide da ku di navînê de bide danîn.
- `unmount()` guhdarîyan jê dike û şêweyên cihgir vedigere; zarokên lîsteyê ji aliyê bangker ve tên rêvekirin.
