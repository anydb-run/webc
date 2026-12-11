# Pag-monitor ng click sa labas ng element

Minomonitornin ang mga click event sa page; kapag ang target ng click ay wala sa loob ng tinukoy na root node, i-trigger ang callback. Angkop ito para sa pagpikit ng mga overlay at dropdown menu.

## Halimbawa ng paggamit

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Mga parameter at return value

- `root`: boundary container node; ang click sa loob nito ay hindi mag-trigger ng callback
- `fn(event)`: callback function na i-trigger kapag naklik ang labas na area
- Magbabalik ng cleanup function para alisin ang global click listener
