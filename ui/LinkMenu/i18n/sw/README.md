# Menyu ya Viungo vya Nje ya Bari ya Juu

Weka jukwaa la uhifadhi wa msimbo, akaunti za mitandao ya kijamii, au viungo vingine vya nje kwenye kitufe kimoja. Kila kiungo hufunguliwa kwenye tabu mpya; unaweza pia kunakili anwani kwa kutumia menyu ya bora ya kulia ya kivinjari.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` huonyesha viungo kwa mpangilio uliowasilishwa. Kila kipengele ni `[jina la ufunguo, anwani]`; tafadhali wasilisha anwani za kutegemewa za HTTP au HTTPS.
- Orodha tupu haionyeshi kitufe. Ikiwa kuna kipengele kimoja tu, kubofya ikoni hufungua kiungo moja kwa moja. Ikiwa kuna vipengele vingi, bofya kitufe au tumia vitufe vya mwelekeo wa juu na chini kufungua menyu, kisha tumia vitufe vya mwelekeo kuchagua na kubofya Enter kufungua. Bofya Esc kufumba na kurudisha mkazo kwenye kitufe.
- `github` na `atomgit` huja na ikoni pamoja na majina ya jukwaa. Kwa viunguo vingine, ikoni ya mnyororo na jina la ufunguo huonyeshwa kiotomatiki. Jina la ufunguo pia ndilo jina la darasa la CSS la kiungo; unaweza kutumia `:is(.LinkMenu.bsky, .LinkMenu .bsky)` kuweka `--link-icon: url('./svg/bsky.svg')`.
- Unaweza kuita `init(jina la menyu, orodha ya majina ya viungo)` ndani ya kazi ya kurudisha ya `$i18n` ili kusasisha majina kwa mpangilio wa awali huku ukidumisha mkazo. Ikiwa orodha ya majina haikupatikani, majina ya kawaida hutumiwa. Ikiwa kuna kiungo kimoja tu, kipengele cha kwanza kwenye orodha hutumiwa kama jina la kitufe.
- `unmount()` hufumba menyu, huondoa nodi na wasikilizaji; inaweza kuitwa tena na tena.
