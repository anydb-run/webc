# @webc.site/rx

A lightweight reactive primitives library for functional components, based on array returns rather than class instances.

Provides a mutable state container `val`, multi-source derived value `calc`, and side-effect binding `bind`. The entire package is just 30 lines with no external dependencies.

## Usage

Demo from [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Create a reactive value [getter, setter, subscriber] and a derived computed value
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Update source state, automatically triggering derived recalculation and bound callbacks
countSet(3)

// Clean up side-effect bindings and derived listeners
unBind()
stopCalc()
```

## API

### val

`val(init)` creates a state container and returns a triple `[get, set, sub]`:

- `get()`: reads the current state value
- `set(next)`: deduplicates via `Object.is`; when the value changes, notifies all subscribers and returns the new value
- `sub(fn)`: registers a change callback `fn(cur)`, returns an unsubscribe function `() => boolean`

### calc

`calc(dep_li, fn)` derives a read-only reactive value from a dependency source array, returning a triple `[get, stop, sub]`:

- `dep_li`: dependency state list, each item being a reactive source in `[get, ..., sub]` format
- `fn(...values)`: a pure function receiving the current values of each dependency to compute the derived result
- `stop()`: one-shot unsubscribe from all upstream dependencies; can be called on component unmount

### bind

`bind(src, fn)` immediately invokes `fn(src[0]())` once with the current value, then subscribes to subsequent changes.

Returns an unsubscribe function that composes directly with the component `unmount()` cleanup flow.
