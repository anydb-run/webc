# Valmynd ytri tengila í efri fjölbyltingu

Setjið kóðavistunarvettungi, samfélagsmiðlunaaðgang eða aðra ytri tengla inn í sama hnapp. Hver tengill opnast í nýjum flipa og hægt er líka að afrita slóðina með hægri smell valmyndar vafrans.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` sýnir tenglana í þeirri röð sem þeim er komið fyrir. Hvert atriði er á formi `[lykilorð, slóð]`. Vinsamlegast notið traustan HTTP- eða HTTPS-slóð.
- Tómur listi sýnir engan hnapp. Ef aðeins er eitt atriði opnast tengillinn þegar smellt er á tákninu. Ef fleiri en eitt atriði eru til er hægt að opna valmyndina með því að smella á hnappinn eða ýta á upp- eða niðurörvarnar, velja atriði með örvarnar og opna það með Enter. Með því að ýta á Esc er valmyndinni lokað og fókusnum skipt aftur yfir á hnappinn.
- `github` og `atomgit` koma með eigin tákn og nafn vettvangsins. Fyrir önnur lykilorð birtast sem stendur hleðjutákn og lykilorðið. Lykilorðið er einnig CSS-flokkur tengilsins; hægt er að stilla `--link-icon: url('./svg/bsky.svg')` með `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Hægt er að kalla `init(valmyndarnafn, listi yfir tengilheiti)` innan `$i18n`-afturkallsfalls til að uppfæra heitin í upprunalegri röð og halda fókusnum. Ef heitolista er sleppt eru sjálfgefin heiti notuð. Ef aðeins er einn tengill er fyrsta atriðið í listanum notað sem heiti hnappsins.
- `unmount()` lokar valmyndinni, fjarlægir hnúta og hlustara og má kalla aftur ítrekað.
