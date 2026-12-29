# Third-Party Authorization Login Plugin

A standalone third-party account login plugin for [Auth](../Auth/), which injects authorization callbacks and the platform list as needed, and dynamically loads [DropBar](../DropBar/) when the login form is opened.

## Usage

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parameters are passed by position: `(authorize, provider_li)`.
- Each item follows the format `[Display Name, CSS Class Name, Platform Numeric ID]`, where the ID must avoid `1` through `8`.
- `provider_li.js` ships with nine common platforms and their icon styles; omit this file when defining custom platforms.
