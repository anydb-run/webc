# Floating Label Liquid Glass Input Field

A floating label input field implemented in pure CSS. When no input is present, the label is centered and serves as a placeholder; on focus or when content exists, it smoothly scales and moves upward to become a top label. A lightweight mount function is also exported so that switching languages refreshes the label and prompt in place without losing input content or focus.

## Usage Example

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

In a static HTML page, you can also write the following structure directly to reuse the pure CSS styles:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## API and Parameters

- `Input(dom, val = '', type = 'text', cls = '')`: Mounts `<label class="Input">` onto `dom` and returns `[ipt, set, unmount]`
- `ipt`: The native `<input>` element; you can directly read/write `.value` or set `.disabled = true`
- `set(label, hint?)`: Updates the floating label text in place; when `hint` is provided, synchronously updates the secondary focus prompt (when not provided or empty, automatically keeps `' '` to drive CSS state toggling)
- `unmount()`: Unmounts the node and cleans up

## Style Classes and State Descriptions

- `.Input`: Default `52px`-height liquid glass floating label input field, supporting RTL logical positioning and hover/focus halo
- `.Input.Sm`: Compact `42px` height with `10px` border radius, suitable for toolbars and combined form rows
- `.Input.Mono`: Input content switches to monospace font `--font-mono`, while the label retains a regular sans-serif font
- `.Input.Err`: Error validation state; border, focus halo, cursor, and floating label all switch uniformly to warning red
- `input:disabled`: Automatically displays a disabled state with a semi-transparent gray background and a disabled cursor
