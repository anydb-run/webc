# Local persistent key-value read/write

Securely wraps browser `localStorage` string read/write operations, compatible with SSR or environments without storage permissions.

## Key Integration Points

Pass in a non-empty storage key and value string. `storeRead(key)` returns an empty string when no record exists or storage is unavailable. When structured data needs to be saved, the caller selects the encoding method. Use separate keys across different components to avoid overwriting each other's preferences.

## Usage examples

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Exported interfaces

- `storeRead(key)`: Reads a string key-value pair; returns an empty string in environments without storage or when the value is empty.
- `storeWrite(key, val)`: Writes a string key-value pair; silently skips if `key` is empty or the environment is unsupported.
