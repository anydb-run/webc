# Type manually or pick a date, month, or year from the calendar

Choose the precision you need. Use `InputDate` for departure dates, `InputMonth` for billing months, and `InputYear` for graduation years. Months and years never pad with fictional days or months.

```js
const departure = InputDate(form)
departure.init('Departure Date')
```

## Input and Selection

- Type `20280229`, `2028/2/29`, or `2028-2-29`; after pressing Enter or losing focus, the display normalizes to `2028-02-29`. Invalid dates keep the original text with a warning; press Esc to restore the last valid value.
- Click the calendar on the right or press ↓ in the input field to expand. Click the year or month at the top to jump; use the left/right buttons to page through. Each week starts on Monday.
- Use arrow keys to move within date cells, Page Up and Page Down to flip months, and Enter or Space to select. Press Esc to collapse; browsing does not alter the selected value.
- The footer lets you clear the value or pick today, this month, or this year based on the device's local date.

## Precision and Return Values

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Billing Month')
bill.setVal('2026-06')
graduation.init('Graduation Year')
graduation.setVal('2024')
```

- The module's default export is `InputDate`, with named exports `InputMonth` and `InputYear`. All three entry points accept a mount container and an optional `onChange(value)`.
- Values are `YYYY-MM-DD`, `YYYY-MM`, and `YYYY` respectively, with a year range of 0001 to 9999. When cleared, the value is `''`. Notifications fire only when the user's submitted valid value changes.
- `init(label)` updates the floating label. It can be called again when switching languages, preserving the input, selection, and browsing position.
- `setVal(text, notify = false)` writes the value and normalizes the format. Returns `true` on success; returns `false` and keeps the original value when invalid. Pass `true` for `notify` to fire a notification on value change.
- `getVal()` returns the last submitted valid value. `input` is the native input element, supporting `name`, `required`, and `disabled`. Use `input.value` to read the unsubmitted raw text.
- `unmount()` collapses the calendar and removes the DOM node and event listeners.
