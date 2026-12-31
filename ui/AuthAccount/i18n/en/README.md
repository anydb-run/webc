# Multi-Account Management Plugin

A standalone account list and switching plugin for [Auth](../Auth/). When not registered, [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) and [Scroll](../Scroll/) are not loaded.

## Usage

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- The optional parameter `renderAvatar(dom, avatar)` customizes avatar rendering; when omitted, [Avatar](../Avatar/) is used by default.
- The re-login action for signed-out accounts in the list is determined dynamically by the currently registered channels and third-party plugins.
- When this plugin is not registered, `Auth` goes directly to the login form without displaying the account list or the back-to-list button.
