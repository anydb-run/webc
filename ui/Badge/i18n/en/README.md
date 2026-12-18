# Count badges and status pill styles

A purely styled glass micro-pill badge (`.Badge`), sharing the glass surface (`--bg-ctl`), hairline border, and soft shadow with `.BtnC`/`.BtnP`. Uses monospaced numerals by default and includes built-in variants for regular, primary, success, and warning semantics.

## Key Integration Points

After importing the styles, add `Badge` to the count node. To update the count, modify the text directly; to switch states, swap the class to `Ok`, `Err`, etc. No initialization or subscription is required. When using color to indicate status, always retain the text description.

## Usage examples

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Style class descriptions

- `.Badge`: Basic glass counting pill (`20px` tall), enables `tabular-nums` monospaced numerals.
- `.Badge.Main`: Primary-colored outlined text label.
- `.Badge.Ok`: Green-outlined text label.
- `.Badge.Err`: Red-outlined text label.
