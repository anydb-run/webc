# Count badges and status pill styles

Minimalist pure-CSS pill badges (`.Badge`) with default tabular numerals, featuring built-in default, primary, success, and warning semantic variants.

## Usage examples

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Style class descriptions

- `.Badge`: Basic gray rounded pill for counts, enabling `tabular-nums` for consistent-width digits
- `.Badge.Main`: Primary light-blue translucent status label
- `.Badge.Ok`: Light-green translucent positive label
- `.Badge.Err`: Light-red translucent warning label
