# Monitorimi i klikimeve jashtë elementit

Monitoron ngjarjet e klikimit në faqe; kur targeti i klikimit nuk ndodh brenda nyjes rrënjë të përcaktuar, aktivizohet funksioni kthimor, i përshtatshëm për mbylljen e shtresave lundruese dhe menuve të rrëzuara.

## Shembull përdorimi

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametrat dhe vlerat e kthyera

- `root`: nyja e enës kufizuese; klikimet brenda saj nuk aktivizojnë funksionin kthimor
- `fn(event)`: funksioni kthimor që aktivizohet kur klikohet zona e jashtme
- Kthen një funksion pastrimi për heqjen e monitoruesit global të klikimeve
