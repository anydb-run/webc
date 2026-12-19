# Mga istilo ng counting badge at status pill

Isang pure style na glass micro-pill badge (`.Badge`), na ginagamit kasama ng `.BtnC`/`.BtnP` ang glass surface (`--bg-ctl`), hairline border, at malambot na anino; default na tabular-nums numerikal na typography, na may built-in na regular, primary, success, at warning semantic variants.

## Mga pangunahing punto sa pag-integrate

Pagkatapos i-import ang style, idagdag lang ang `Badge` sa counting node. Kapag ina-update ang bilang, baguhin lang nang direkta ang text; kapag nagpapalit ng estado, palitan ang mga class tulad ng `Ok` o `Err`, hindi na kailangang mag-initialize o mag-subscribe. Kapag gumagamit ng kulay para ipahiwatig ang estado, panatilihin din ang text na nagpapaliwanag.

## Halimbawa ng paggamit

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Paliwanag sa mga style class

- `.Badge`: Pangunahing glass counting pill (`20px` ang taas), na may naka-enable na `tabular-nums` monospace digits.
- `.Badge.Main`: Label na may primary-colored stroke na teksto.
- `.Badge.Ok`: Label na may berdeng stroke na teksto.
- `.Badge.Err`: Label na may pulang stroke na teksto.
