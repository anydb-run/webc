# Kikoa cha kuonyesha msimbo chenye rangi nyepesi na kuiga kwa kubofya mara moja

Sehemu za msimbo na visanduku vya amri za mstari mmoja zenye muonekano wa kioo wenye rangi nyepesi na mabadiliko hafifu, zikiwa na kitufe cha kuiga chenye ikoni ya `Copy` kilichojengewa ndani.

## Mfano wa matumizi

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Vigezo na thamani zinazorudishwa

- `dom`: nodi mwenyeji ya kuunganisha
- `text`: Mfuatano wa awali wa msimbo, ambao baadaye unasasishwa mahali pake kwa kutumia `setText(text)`
- `lang`: alama ya lugha, chaguo
- `inline`: iwapo hali ya amri ya mstari mmoja iliyokusanywa itawashwa; thamani ya kawaida ni `false`
- Inarudisha `[setText, unmount]`: utendaji wa kusasisha maudhui na utendaji wa kuondoa na kufanya usafi
