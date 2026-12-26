# Mga istilo ng counting badge at status pill

Puro-style na translucent na glass na maliit na pill badge (`.Badge`), pinagsama ang mapusyaw na kulay na likuran, makitid na gilid, at kaunting highlight sa itaas; sa default, ginagamit ang `11px` na tabular-nums na numero, at may built-in na limang semantic na variant: regular, primary, success, warning, at error.

## Mga pangunahing punto sa pag-integrate

Pagkatapos i-import ang style, idagdag lang ang `Badge` sa counting node. Kapag ina-update ang bilang, baguhin lang nang direkta ang text; kapag nagpapalit ng estado, palitan ang mga class tulad ng `Ok` o `Err`, hindi na kailangang mag-initialize o mag-subscribe. Kapag gumagamit ng kulay para ipahiwatig ang estado, panatilihin din ang text na nagpapaliwanag.

## Halimbawa ng paggamit

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Paliwanag sa mga style class

- `.Badge`: base glass na count pill (`20px` taas, `11px` font size), naka-enable ang `tabular-nums` pantong na numero
- `.Badge.Main`: label na may mapusyaw na primary na likuran at makitid na gilid
- `.Badge.Ok`: label na may mapusyaw na berde na likuran at makitid na gilid
- `.Badge.Warn`: label na may mapusyaw na amber na likuran at makitid na gilid
- `.Badge.Err`: label na may mapusyaw na pula na likuran at makitid na gilid
