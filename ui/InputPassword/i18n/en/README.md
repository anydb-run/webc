# Password input with show/hide toggle

Run `webc add InputPassword`. The component reuses the floating label and native input from [Input](https://webc.site/zh/ui/Input). Click the eye icon on the right to toggle visibility while preserving the input value and cursor position.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('New password', 'Enter new password')
```

- `InputPassword(dom, value?, cls?)` hides the password by default and has an empty initial value. `cls` supports [Input styles](https://webc.site/zh/ui/Input) such as `Sm` and `Err`.
- Login uses `current-password` by default. When signing up or resetting a password, set `input.autocomplete` to `new-password`.
- `init(label, hint?)` updates the label and focus hint together; omitting the hint clears the previous hint. It can be called in a `$i18n` callback. The screen reader text for the view button is updated by the component itself.
- Setting `input.disabled = true` hides the view button. Calling `unmount()` clears the password and removes the node and listeners.
