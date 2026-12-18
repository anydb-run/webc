# Captcha input and resend countdown

Run `webc add InputCode`. A single component mounts the account and captcha input fields and sets both lines of text at once.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Email', 'Captcha', 'Enter the captcha from the email')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` defaults to email, and the account field is required. If the format is invalid, display a message below the account field and stop sending. For the SMS form, pass `'tel'`, then call `init('Phone Number', 'Verification Code', 'Please enter the verification code in the SMS')`.
- `init(account_label, code_label, hint?)` updates the two labels and the captcha hint in place. Omitting the hint clears the previous one. Switching languages preserves the input value, focus, and countdown.
- `sendCode(account, signal)` accepts an email address or phone number string with leading and trailing whitespace trimmed, along with an `AbortSignal`. It can return the wait time in seconds directly, or return a `Promise<number>`. The demo defaults to returning `60`, meaning resend is allowed after 60 seconds. In production, defer to the seconds value returned by the server.
- Only positive numbers will start the countdown. A return value of `0` indicates that nothing was sent; if an error is thrown, the button will prompt the user to try again. During sending, the button displays the [Load](https://webc.site/zh/ui/Load) animation. After successful sending, it shows "Sent" and a [circular countdown](https://webc.site/zh/ui/Countdown). Hovering, tapping, or focusing with the keyboard will display a resend prompt. Resending is not allowed while sending or during the countdown. Unmounting the component will abort the send request.
- After a successful send, focus the verification code input field. `code.value` is a string and retains leading zeros. When switching accounts or after a successful send, the old verification code and its corresponding error message are cleared together. Switching back to the original account restores the remaining time.
- `unmount()` unmounts both lines, cancels the request, and cleans up the captcha, timers, and listeners.

## When the Form Already Has an Account Input Field

In the example, `initSender` is the `init` exported by this component.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Captcha', 'Enter the captcha from the email')
```

`account` is an existing native input field managed by the form. Reusing the same `mount` preserves the countdown across forms. Create a separate sender for SMS login, registration, and password reset, each with its own independent timer.

When combined with [InputPhone](https://webc.site/zh/ui/InputPhone), use `mount(form, phone.input, phone.number)`. The optional third argument is a function that reads the account string; sending, account-change detection, and the countdown all use the full number it returns.
