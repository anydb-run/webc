# Uunganishaji wa pande mbili kati ya hifadhi ya ndani na hali ya ukurasa

Kivuchoni, uunganishe mstari kwa jina la kitufe. Tumia tena [store](https://webc.site/zh/ui/store) kwa kuandika na kusoma localStorage, [rx](https://webc.site/zh/ui/rx) kwa ushirikiano wa mifano ya ukurasa huo huo, na [dom](https://webc.site/zh/ui/dom) kwa kushiriki usikilizaji wa storage kati ya tabu.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` hupokea jina la ufunguo lisilo tupu na utendaji wa kuboresha. Wakati wa uunganishaji wa kwanza, `apply(value)` huitwa mara moja. Ikiwa hakuna rekodi au hifadhi haiwezi kutumiwa, mstari tupu hutumwa.
- `save(value)` huandika mstari na kuwajulisha uunganishaji mwingine wenye jina linalofanana, bila kuandika tena kwenye chanzo. Thamani inayorudi haielezi. Mabadiliko au kufuta rekodi kati ya tabu hufanya ufunguo huo usomwe upya.
- Tumia majina tofauti ya ufunguo kwa viwanja tofauti. Hata ikiwa hifadhi haiwezi kutumiwa, mifano iliyosakinishwa kwenye ukurasa huu bado inaweza kuendelezwa.
- `unbind()` huvunja uunganishaji na kuzima utendaji wa kuandika uliorudishwa katika mfululizo huu. Unaweza kuitwa mara kwa mara.
