# Phone Number Input with Searchable Country or Region Dialing Codes

Use [SelectSearch](https://webc.site/zh/ui/SelectSearch) to filter by dialing code, region name in the current language, English name, or two-letter region code. Use arrow keys to select, Enter to confirm, and Esc to cancel. You can also paste a full number with a leading plus sign into the phone number field.

```js
const phone = InputPhone(form)
phone.init('Phone')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Phone', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` — the third parameter specifies the region and dialing code. The initial value can be a local number or a full number starting with +; full numbers are split by the longest dialing code.
- `init(label, hint?)` updates the phone number label and hint in place. When the UI language changes, region names are updated via the browser's `Intl.DisplayNames`.
- `input` is the local number input field. Switching the dialing code also triggers the `input` event on this field.
- `number()` returns a number string with the plus sign and dialing code, stripping spaces, parentheses, and hyphens while preserving leading zeros. It returns an empty string if the dialing code is invalid, the local number is empty, contains non-digit characters, or the total exceeds 15 digits. Number rules for each region are validated by the business side.
- `selection()` returns an option identifier composed of the region code and dialing code, e.g. `CA+1`. Pass this value back on remount to distinguish regions that share a dialing code.
- `preference()` returns the selected region identifier, or an empty string when auto-inferred. Pass this value back on remount to preserve the auto-matching behavior.
- `unmount()` closes the dropdown, unbinds storage, and removes the node, listeners, and language subscriptions.

## Default Dialing Code and Local Persistence

When no initial number or region is specified, a record with the same name is read first. If no record exists, the current language `LANG` from [$i18n](https://webc.site/zh/ui/$i18n) is used to infer the common region via [country](https://webc.site/zh/ui/country). For example, `zh` selects +86, `zh-TW` selects +886, and `ja` selects +81. If the region is not in the SMS list, +86 is used. Only unedited empty inputs follow language changes for the default dialing code.

Local storage is not read or written by default. After calling `setName('checkout')`, the input's `name` is `checkout`, and [storeBind](https://webc.site/zh/ui/storeBind) records the most recently entered region, dialing code, and local number under `webc:phone:checkout`. Instances with the same name sync across the same page and same-origin tabs. Independent fields such as recipient and contact should use different names.

Clearing the number retains the dialing code. Calling `setName('')` stops syncing while preserving the current value and existing records. Numbers are stored in plain text in the browser; enable with caution on shared devices.

## Dialing Code Sources

Dialing codes are compiled from [Alibaba Cloud international dialing codes](https://help.aliyun.com/zh/sms/product-overview/dialing-codes), with the [Dutch Caribbean dialing code +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) added per the [SMS destination list](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). The list is stored locally; actual deliverable coverage depends on the SMS service configuration.
