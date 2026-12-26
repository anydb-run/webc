# Roghchlár naisc sheachtracha sa bharra uachtair

Cuir ardáin óstála cóid, cuntais shóisialta nó naisc sheachtracha eile in aon chnaipe amháin. Osclaítear gach nasc i dtáb nua, agus is féidir an seoladh a chóipeáil freisin ó roghchlár deaschliceála an bhrabhsálaí.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- Taispeánann `LinkMenu(dom, link_li)` na naisc de réir an oird a chuirtear ar fáil. Is é gach mír `[ainm eochrach, seoladh]`, agus cuir seoladh HTTP nó HTTPS iontaofa ar fáil.
- Ní thaispeántar cnaipe le liosta folamh. Nuair nach bhfuil ach mír amháin ann, osclaíonn cliceáil ar an deilbhín an nasc go díreach. Nuair a bhíonn níos mó ná mír amháin ann, cliceáil ar an gcnaipe nó brúigh na heochracha saighde suas/síos chun an roghchlár a oscailt, ansin roghnaigh leis na heochracha saighde agus brúigh Enter chun é a oscailt. Brúigh Esc chun é a dhúnadh agus an fócas a chur ar ais ar an gcnaipe.
- Tá deilbhín agus ainm an ardáin ag `github` agus `atomgit` mar chuid dhílis. I gcás eochracha eile, taispeántar deilbhín naisc agus ainm an eochrach de réir réamhshocraithe. Is é ainm an eochrach freisin ainm ranga CSS an naisc, agus is féidir `--link-icon: url('./svg/bsky.svg')` a shocrú le `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Is féidir `init(ainm an roghchláir, liosta ainmneacha na nasc)` a ghlaoich in aisghlao `$i18n` chun na hainmneacha a nuashonrú de réir an oird bhunaidh agus an fócas a choimeád. Má fhágtar liosta na n-ainmneacha ar lár, úsáidtear na hainmneacha réamhshocraithe. I gcás aon naisc amháin, úsáidtear an chéad mhír sa liosta mar ainm an chnaip.
- Dúnann `unmount()` an roghchlár, baineann sé na nóid agus na héisteoirí, agus is féidir glaoch air arís agus arís eile.
