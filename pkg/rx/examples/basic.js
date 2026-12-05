import { bind, calc, val } from '@webc.site/rx'

// Create reactive state [get, set, sub] and derived computation
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Update source value and emit derived update
countSet(3)

// Clean up side-effect subscription and derived listener
unBind()
stopCalc()
