# Gjennomsiktig, flytande taknavigeringslinje

Gjennomsiktig, rammelaus navigeringslinje med spor på begge sider. Støttar automatisk falding saman ved nedrulling og vising ved opprulling i rullebeholderen.

## Bruksempel

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametrar og returverdiar

- `dom`: Vertsnoden som skal festast
- `scroll_view`: Valfri rullebeholder som skal lyttast til; ved innsending blir falding ved nedrulling og vising ved opprulling aktivert
- Returnerer `[left, right, unmount]`: Behaldarane for venstre- og høgrespor, samt ein oppryddingsfunksjon ved avmontering
