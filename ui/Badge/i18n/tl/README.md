# Mga istilo ng counting badge at status pill

Minimalistang pill badge sa purong istilo (`.Badge`), default na tabular-nums na numerong may parehong lapad, na may built-in na regular, primary, success, at warning na semantic variant.

## Halimbawa ng paggamit

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Paliwanag sa mga style class

- `.Badge`: Pangunahing kulay-abong bilugang counting pill, na may `tabular-nums` para sa numerong may parehong lapad
- `.Badge.Main`: Asul na primary status tag na may bahagyang transparency
- `.Badge.Ok`: Berdeng positive tag na may bahagyang transparency
- `.Badge.Err`: Pulang warning tag na may bahagyang transparency
