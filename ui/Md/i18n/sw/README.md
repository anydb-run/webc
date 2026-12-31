# Kipengele rahisi na salama cha kuonyesha Markdown

Huonyesha maandishi ya Markdown kuwa nodi za mpangilio kwenye kanvasi isiyo na mipaka, huchuja protokoli hatari za viungo na kujumuisha bloki za `Code` pamoja na kitufe cha kunakili.

## Nukta muhimu za uunganishaji

Ingiza tu kontena na maandishi ya Markdown ili kuonyesha maudhui makuu; vizuizi vya msimbo na kitufe cha kunakili huwekwa na kijenzi. Ikiwa mpiga anayoitisha tayari ametengeneza HTML tuli, tumia `mdHydrate(root)` kuchukua udhibiti wa vizuizi vya msimbo ili kuepuka kuonyesha maudhui makuu tena.

## Mfano wa matumizi

```js
const [setMd, unmount] = Md(host, '# Kichwa\n\nMaudhui ya mwili')
```

Maandishi ya msimbo huonyeshwa mara moja. Vinapokutana na kizuizi cha msimbo, ndipo `Code` na `Copy` huapakuliwa; wakati wa kusubiri, `Load` ndogo huonyeshwa katika kona ya juu kulia. Hata ikiwa upakuaji unashindwa, bado unaweza kuchagua maandishi kwa mikono. Tengeneza chaguo za uonyeshaji kwa kutumia `mdOptions()` ya [markdown](https://webc.site/zh/ui/markdown), kisha uzipitishe kama kigezo cha nne. Itisha `setMd(next_md, next_opt)` kusasisha maudhui; wakati wa kuondoa, itisha `unmount()`.

## Mchoro mbalimbali wa mtiririko katika hati moja

Kila mchoro uandikwe kwenye kizuizi tofauti cha msimbo cha `mermaid`. Mchoro wa kwanza huanzisha kupakuliwa kwa kifaa cha kuonyesha, huku michoro mingine ikishiriki upakuaji huo huo. Wakati wa kusubiri, nafasi ya kila mchoro itaonyesha [Load](../Load/). Makala zisizo na michoro ya mtiririko hazitapakua kifaa cha kuonyesha.

Kwa mfano, michoro hii miwili inayofuata inaweza kutumia nambari zilezile za vuguvugu bila kuathiriana.

```mermaid
flowchart LR
  A[Hariri makala] ==>|Hifadhi| B[Tengeneza ukurasa]
```

```mermaid
graph LR
  A[Fungua ukurasa] ==>|Pakua kadiri inavyohitajika| B[Onyesha mchoro wa mtiririko]
```

Ikiwa kupakuliwa kwa moduli kushindwa, aina ya mchoro isipoendelezana, au mchoro ukiwa haina vuguvugu, msimbo husika wa chanzo utabaki. Baada ya kusasisha maandishi au kuondoa kipengele, kazi ya zamani ya kupakua haitabadilisha maudhui mapya.

## Vigezo na uaguzi

- Kwa kawaida hutolewa `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: huunganisha kontena ya hati na kurudisha `[setMd, unmount]`. `setMd(next_md, next_opt)` hubadilisha maudhui makuu na chaguo.
- `codeMount(host, code, lang)` inaweza kubinafsisha vizuizi vya msimbo. `host` ni vuguvugu la nafasi la kizuizi cha msimbo, `code` ni maandishi ya msimbo, na `lang` ni alama ya lugha ya kizuizi. Kiingilio cha pili cha thamani iliyorudishwa hutumika kama utendaji wa kuondoa. Kutuma kizindua hiki kunachukua udhibiti wa vizuizi vyote vya msimbo, ikiwemo michoro ya mtiririko.
- `opt` inakubali chaguo za uonyeshaji za [markdown](https://webc.site/zh/ui/markdown), zikiwemo `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` na `font_url`.
- Kadiri ya hiari, `onTitle(title)` inapokea kichwa cha kiwango cha kwanza cha mstari wa kwanza mara ya kwanza ya uonyeshaji na kila mara maudhui makuu yanapobadilishwa. Ikiwa hakuna kichwa, inapokea mstari mtupu. Inaweza kutumiwa moja kwa moja kusasisha kichwa cha dirisha linaloonekana.
- Ikiwa unahitaji tu kusoma kichwa na metadeta, ingiza `mdBrief` kutoka `@webc.site/ui/markdown.js`; hii inaweza kuepuka kupakia mitindo ya kijenzi.
- Utoaji ulioitwa kwa jina `mdSplit(md_text = '')`: huchota kichwa cha kwanza cha `# ` kama muhtasari, kisha hurudisha `[brief, body, meta]`.
- Utoaji ulioitwa kwa jina `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: huonyesha maudhui moja kwa moja kwenye nodi iliyotajwa na kurudisha utendaji wa usafishaji.
- Utoaji uliojulikana `mdHydrate(root)`: hupakua kifaa cha kuonyesha na kitufe cha kunakili kwa michoro ya mtiririko na vizuizi vya kawaida vya msimbo kwenye ukurasa tuli. Utendaji wa kuondoa unaorudishwa hurejesha vuguvugu asili.
