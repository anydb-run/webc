# Hide on Scroll Down, Show on Scroll Up

Monitor the direction of the scroll container and trigger the collapse or expand state of the navigation bar or floating toolbar with a debounced threshold.

## Key Integration Points

The required parameters are the scroll container and `onChange(hidden, floated)`. `offset` determines where floating begins, and `delta` determines how much scrolling is needed to toggle visibility. The callback is only triggered when the state changes; call the returned unbind function when leaving the page.

## Usage

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parameters & Return Value

- `scroll_view`: the scroll monitoring container element
- `onChange(hide)`: state-change callback; pass `true` to hide on scroll down, `false` to show on scroll up
- `offset = 48`: top safety threshold; always shown when the scroll distance does not exceed this value
- `delta = 6`: debounce step threshold; filters out minor jitter to prevent frequent flickering
- Returns a cleanup function `unmount()` to unbind the scroll listener
