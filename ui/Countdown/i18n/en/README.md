# Ring Countdown

The black arc shrinks over time, with the center displaying the remaining seconds. It can be placed next to button text or used independently.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` returns a start function and an unmount function. It fires the callback immediately on start, then updates once per second. On completion, it calls back with `0` and hides the ring.
- `init(seconds, end?)` accepts the total seconds and an optional end timestamp (in milliseconds). If the end time is omitted, timing starts from now. To resume an existing countdown, pass in the original total seconds and end time; the arc retains its current progress.
- Calling `init` again replaces the previous timer. `init(0)` ends immediately. `unmount()` clears the timer and removes the ring.
