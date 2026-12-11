# Pure CSS loading animation

A lightweight, purely styled circular loading animation component built on `Lg` design tokens. It defaults to a restrained, neutral grayscale palette (overrideable via `--c-load`), automatically adapts to reduced-motion settings, and has no JS runtime dependencies.

## Usage examples

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Style class descriptions

- `.Load`: A default `24x24px` circular loading indicator.
- `.Load.Sm`: A compact `16x16px` inline or button-sized indicator.
- `.Load.Big`: A prominent `36x36px` loading indicator.
- `.LoadBox`: A centered placeholder container (default minimum height `120px`), commonly used to reserve space before asynchronous content is mounted.
