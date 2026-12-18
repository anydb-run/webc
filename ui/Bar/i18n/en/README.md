# Delayed top refresh progress bar (supports singleton idempotency and concurrent counting)

Displays a delayed loading progress bar at the top of the viewport. By default it delays for 200 milliseconds to avoid flickering from rapid requests, and multiple concurrent calls are automatically merged into a single progress bar.

## Key Integration Points

A single async task can be passed directly to `barRun(fn)`; both completion and errors stop the timer. When integrating manually, save the `done` reference from each `barStart()` call. For example, pass `() => barStart()` to `setOnStart` of the [router](https://webc.site/zh/ui/router); the router will invoke it when the current navigation ends.

## Usage examples

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parameters and exports

- `barStart(delay_ms = 200, host = null)`: Starts a loading count and returns an idempotent `done()` end function; repeated calls to `done()` are safe
- `barRun(fn, delay_ms = 200, host = null)`: Wraps an async task to automatically start and stop the progress bar and returns the task result
- `barDone(host)`: Forces completion and removes the progress bar from the specified host
- `delay_ms`: Delay in milliseconds before the bar appears; `0` means immediate appearance
- `host`: Container node to mount on; defaults to `document.body`
- Default export is the same as `barStart`
