# അത്യന്തം ലളിതമായ നേറ്റീവ് Web DOM പ്രിമിറ്റീവ് ലൈബ്രറി

തേർഡ്-പാർട്ടി ഡിപ്പൻഡൻസികളൊന്നുമില്ലാതെ ബ്രൗസറിന്റെ നേറ്റീവ് DOM ഓപ്പറേഷനുകൾ, ഇവന്റ് ബൈൻഡിങ്ങും ഐഡെമ്പോട്ടന്റ് ക്ലീനപ്പും ഉൾക്കൊള്ളുന്ന ടൂൾസെറ്റ്; കൈയെഴുത്ത് ബോയ്ലർപ്ലേറ്റ് കോഡിന് പകരമായും ഹെഡ്‌ലെസ് DOM ടെസ്റ്റുകളുമായി പൊരുത്തപ്പെടുന്നു.

## ഉപയോഗ ഉദാഹരണം

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'നിശ്ചയിക്കുക')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## എക്സ്പോർട്ട് ഇന്റർഫേസുകൾ

- നോഡ് സൃഷ്ടി: `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（സ്വയം `type="button"` സജ്ജീകരിക്കും）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- നോഡ് വായന/എഴുത്ത്: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- ട്രീ ഓപ്പറേഷനുകൾ: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- ഇവന്റുകളും ക്ലീനപ്പും: `$on(el, evt, fn, opt)` (`tap -> click` മാപ്പിംഗിനും പാസീവ് സ്ക്രോൾ ലിസണറുകൾക്കും പിന്തുണ), `$hub(target, evt, fn)` (`WeakMap + Set` അടിസ്ഥാനമാക്കി ഓരോ ടാർഗറ്റ് ഇവന്റിനും ഒരേ നേറ്റീവ് ലിസണർ പങ്കിടുകയും കൗണ്ട് പൂജ്യമാകുമ്പോൾ സ്വയമേവ അൺബൈൻഡ് ചെയ്യുകയും ചെയ്യുന്നു), `$esc(fn)`, `un = $un(un_li, onDone)`
