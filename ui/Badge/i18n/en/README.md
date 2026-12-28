# Count badges and status pill styles

A purely presentational semi-transparent glass micro-pill badge (`.Badge`), featuring a pastel-toned base, a thin border, and a subtle top highlight, defaults to `11px` tabular-numeral typography and includes five built-in semantic variants: default, primary, success, warning, and error.

## Key Integration Points

After importing the styles, add `Badge` to the count node. To update the count, modify the text directly; to switch states, swap the class to `Ok`, `Err`, etc. No initialization or subscription is required. When using color to indicate status, always retain the text description.

## Usage examples

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Style class descriptions

- `.Badge`: base glass count pill (`20px` height, `11px` font size), with `tabular-nums` tabular numerals enabled
- `.Badge.Main`: primary pastel-toned base and border label
- `.Badge.Ok`: green pastel-toned base and border label
- `.Badge.Warn`: amber pastel-toned base and border label
- `.Badge.Err`: red pastel-toned base and border label
