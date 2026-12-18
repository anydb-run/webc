# Kipengele rahisi na salama cha kuonyesha Markdown

Huonyesha maandishi ya Markdown kuwa nodi za mpangilio kwenye kanvasi isiyo na mipaka, huchuja protokoli hatari za viungo na kujumuisha bloki za `Code` pamoja na kitufe cha kunakili.

## Mfano wa matumizi

```js
const [setMd, unmount] = Md(host, '# Kichwa\n\nMaudhui ya mwili')
```

## Vigezo na uaguzi

- Uaguzi wa chaguo-msingi `Md(dom, md_text)`: huingiza kwenye chombo cha hati na kurudisha `[setMd, unmount]`
- Uaguzi ulioitwa `mdSplit(md_text)`: huchota mstari wa kwanza wa `# ` kuwa maelezo mafupi, kisha hurudisha `[brief, body]`
- Uaguzi ulioitwa `mdRender(host, md_text)`: huonyesha maudhui moja kwa moja kwenye nodi iliyotajwa na kurudisha utendaji wa kufuta
- Jina na uagize `mdHydrate(root)`: kwa vizuizi vya msimbo vya `pre.MdCode` vinavyorundikwa kimiminika, vifungie vyenyeji kuzunguka na kusanikiza kitufe cha `Copy` cha kunakili, kisha rudisha utendaji wa kuondoa
