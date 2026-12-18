# Minimal Reactive Value Container with Derived Subscriptions

A zero-dependency, pure-function reactive signal container that provides state management, derived computations, and side-effect binding.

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

- `hook(replay = false)` returns `[on, emit]`. If the same callback is subscribed to repeatedly, it is registered only once. When `replay` is enabled, new subscribers immediately receive the arguments from the last trigger.
- `val(init)` creates a reactive value and returns `[get, set, sub]`, automatically skipping notification via `Object.is` when the value is unchanged
- `calc(dep_li, fn)` derives a computed value from a list of dependent signals and returns `[get, unmount, sub]`
- `bind(src, fn)` immediately invokes the callback once and subscribes to changes, returning an unsubscribe function

## Registering and Unregistering Optional Callbacks

`setter(apply)` creates a registration function for an option or a group of callbacks to be replaced together, for example `let onError` and `const setOnError = setter((fn) => (onError = fn))`. Calling `setOnError(fn)` returns the unregistration function for this registration. If the same function is set repeatedly, the old unregistration function will not be cleared by the new registration. `setOnError(null)` clears the callback. For multi-parameter registration, `apply` receives all parameters in their original order, and unregistration clears the entire group.

## Per-Invocation Options

`optionsNew(define, defaults)` creates independent options for each invocation. `define(update)` returns a set of named setter methods; `update` mutates the current instance and returns it. See [RPC requests](https://webc.site/zh/ui/hix) and [Markdown rendering](https://webc.site/zh/ui/markdown) for usage.

## Cross-tab Broadcasting

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` uses the browser's native `BroadcastChannel`. `post(data)` sends messages to other instances on the same-origin, same-name channel. This instance does not receive its own messages. `on(fn)` returns an unbind function, and `close()` closes the channel.
