# Kikoa cha kuonyesha msimbo chenye rangi nyepesi na kuiga kwa kubofya mara moja

Sehemu za msimbo na visanduku vya amri za mstari mmoja zenye muonekano wa kioo wenye rangi nyepesi na mabadiliko hafifu, zikiwa na kitufe cha kuiga chenye ikoni ya `Copy` kilichojengewa ndani.

## Mambo Muhimu ya Kuunganisha

Unaponyesha sehemu moja tu ya maandishi, tumia `Code(dom, text)`. Alama ya lugha na modhi ya ndani zinaweza kupuuzwa. Mabadiliko ya amri yanapotokea, ita moja kwa moja `setText(next)`; kitufe cha kunakili kitasoma maudhui yaliyosasishwa. Unapofuta bloku ya msimbo, ita `unmount()` ili kufuta pia mwingiliano wa kunakili.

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
- Kuna nodi ya msimbo tayari, tumia utoaji ulioitwa `codeCopy(root, code)` kuongeza kitufe cha kunakili kwenye chombo. Kuita fungsi ya usafishaji inayorudishwa kunaweza kuondoa kitufe huku ukihifadhi msimbo wa awali.
