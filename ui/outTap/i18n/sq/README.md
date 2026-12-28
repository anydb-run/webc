# Monitorimi i klikimeve jashtë elementit

Monitoron ngjarjet e klikimit në faqe; kur targeti i klikimit nuk ndodh brenda nyjes rrënjë të përcaktuar, aktivizohet funksioni kthimor, i përshtatshëm për mbylljen e shtresave lundruese dhe menuve të rrëzuara.

## Pika kryesore të integrimit

Transmetoni nyjën rrënjë që duhet mbrojtur dhe `fn(event)`. Klikimet brenda nyjës rrënjë dhe nënnyjeve të saj do të shpërfillen. Kur shtresa pop-up mbyllet, thirrni funksionin e shkëputjes që kthehet; kur hapet sërish, lidhni përsëri, për të shmangur që shtresa pop-up tashmë e fshehur të vazhdojë të reagojë ndaj klikimeve.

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
