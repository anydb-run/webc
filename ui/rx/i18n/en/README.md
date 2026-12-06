# Minimal Reactive Value Container with Derived Subscriptions

Zero-dependency, pure-functional reactive signal container compatible with both Web and Lynx, providing state containers, derived computations, and side-effect bindings.

## Usage Examples

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Exported API

- `val(init)` creates a reactive value and returns `[get, set, sub]`, automatically skipping notification via `Object.is` when the value is unchanged
- `calc(dep_li, fn)` derives a computed value from a list of dependent signals and returns `[get, unmount, sub]`
- `bind(src, fn)` immediately invokes the callback once and subscribes to changes, returning an unsubscribe function
