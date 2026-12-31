# Plugin para sa Third-Party Authorized Login

Isang hiwalay na plugin para sa third-party account login na nakatuon sa [Auth](../Auth/). Nag-i-inject ito ng authorization callback at listahan ng platform ayon sa pangangailangan, at dinamikong naglo-load ng [DropBar](../DropBar/) kapag binuksan ang login form.

## Paggamit

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Ipasa ang mga parameter ayon sa posisyon: `(authorize, provider_li)`.
- Ang format ng bawat item ay `[display name, CSS class, platform numeric ID]`, at kailangang iwasan ng ID ang `1` hanggang `8`.
- May kasamang siyam na karaniwang platform at kaukulang icon style ang `provider_li.js`; kapag gumagamit ng custom na platform, hindi na kailangang i-import ang file na ito.
