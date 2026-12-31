# Combine Account Settings as Needed

Use `init(load)` to create the settings page, then `push` fields in display order. Each instance is configured independently; fields that are not added will not be shown. A minimum of one field is required.

```js
const settings = init(load).push(nameField(rename))
```

When opening the settings page, read the data of the current account. Only load the components required for the contact list or edit page when entering them. The phone number input field and verification code component are loaded in parallel. The contact information and password edit pages use [skeleton screens](../Load/), reserving space based on the number of input fields and the height of the action bar. When revisiting a page that has already been loaded, its content is displayed directly. You can navigate back during the loading period, and any delayed results will not overwrite the current page.

The "Existing avatar" toggle in the demo is used to compare the two entry points: upload and crop. Turning it off and on again restores the last saved avatar. The toggle affects only the demo; in production, the display state is determined by the avatar URL in the data.

## Combined Fields

`push(...field_li)` returns the same mount function, supporting chained calls. Fields added while the page is open retain existing inputs and verification-code countdowns.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` is the `init` function for [Auth](https://webc.site/zh/ui/Auth). You can also call `const unmount = settings(dom, uid, onSaved, onBack)` directly. When `onBack` is provided, a back button is shown on the home page. After a successful save, the optional `onSaved` callback is invoked to notify the outside to refresh the account list. Call `unmount()` when leaving the page.

## Editing Methods

- When no avatar exists, "Avatar" is displayed. Tapping the text or the pencil lets you select an image directly. When an avatar already exists, tapping the image or pencil opens [ImgCrop](https://webc.site/zh/ui/ImgCrop), where you can recrop or replace the image. The avatar is updated only after saving.
- Usernames are edited in place using [InlineEdit](https://webc.site/zh/ui/InlineEdit). Press Enter to save and Esc to cancel.
- Passwords and contact information are edited on separate pages. Unsubmitted content is discarded when returning. The settings home page shows only the primary email and primary phone number.

## Reading Data

`load(uid, signal)` returns `[username, email list, phone number list, avatar URL, whether a password has been set]`. Each contact entry is `[value, isPrimary]`. Each contact type has exactly one primary entry. An empty list is represented as `[]`, and no avatar is represented by an empty string. Do not return the password.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` is the user ID of the row that opened the settings page, which may differ from the current account. The server should check the login status and operation permissions for this ID. Loading failures can be retried. Leaving the settings page cancels the load and ignores any late results.

## Saving Data

The callback can return a result directly or return a Promise. Except for uploads and verification-code sends, a successful save returns `1`, a rejection returns `0`, and request exceptions are thrown directly. On failure, the input is retained. Duplicate submissions are prohibited while saving. After the dialog is closed or the callback returns, already-submitted operations continue to execute; on success, the outside is still notified to refresh.

- `rename(uid, name)` saves the username with leading and trailing whitespace trimmed. This corresponds to the display name in the account list.
- `upload(uid, file)` accepts a cropped 512 × 512 PNG file. On success it returns a displayable avatar URL; on failure it returns an empty string. You can customize avatar display with `avatarField(upload, renderAvatar)`, where `renderAvatar(dom, url)` returns an unmount function. The avatar URL must be readable by a canvas. If the displayed value is a resource identifier, you can also pass a third parameter `source(value, container)` to return a readable image URL.
- `avatarField(upload, renderAvatar, source, min_size)`'s fourth parameter specifies the minimum crop margin on the original image. By default, it displays at 2x scale while retaining 256 pixels. When using the default rendering, you can write it as `avatarField(upload, undefined, undefined, 320)`. It cannot be saved if image decoding fails or the dimensions are insufficient.
- `changePassword(uid, current, next)` changes the password. When setting a password for the first time, `current` is an empty string. The interface verifies the new password twice, and the server validates both the current and new passwords.

## Multiple Emails and Phone Numbers

Both contact types share the same set of operations. Tapping the pencil for the first time adds a new entry directly. When records already exist, tapping the pencil opens a management list where the plus button at the bottom adds more entries. Each entry can be edited. The menu on other entries lets you set one as primary or confirm removal. To remove a primary entry, first set another entry as primary.

- `send(uid, value, signal)` sends a verification code to a new email or phone number and returns the number of seconds to wait before resending. A sending failure throws an exception. Aborting the edit also aborts the send. Phone numbers include the international dialing code, e.g. `+8613900000000`.
- `save(uid, previous, value, code)` validates and adds or replaces a contact entry. When adding, `previous` is an empty string and the first entry automatically becomes primary. When replacing, the original primary status is preserved.
- `primary(uid, value)` sets the specified value as the sole primary entry for that type. The previous primary entry is retained as a regular entry.
- `remove(uid, value)` removes a non-primary entry.

## Extensions

`settings.push(customField)` appends a custom component. `customField(dom, uid, profile, onSaved, open)` receives a mount node, user ID, current data, a refresh callback, and a function to open a subpage. The component can compose [EditRow](https://webc.site/zh/ui/EditRow). After a successful save it should call `onSaved?.()` and return an unmount function to release its own listeners and resources.

Call `open(view)` to enter a subpage. `view(body, setTitle, back)` mounts content inside `body`, calls `setTitle(text)` to update the title, and returns an unmount function. `back()` is called on successful save or cancellation. For multi-level pages, use `open(view, previous)` to specify how to reconstruct the previous page; if omitted, it returns to the settings home page.
