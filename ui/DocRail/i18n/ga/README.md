# Colún taobhach gléasta a athraíonn a shuíomh agus a airde de réir na barra naisc thar barr

Cuir `.DocRail` leis an gcolún taobhach agus suigh é in éineacht leis an bpríomhábhar. Nuair a scrollann an leathanach, fanann an colún taobhach faoin bharr naisc; má bhíonn an t-ábhar rófhada, féadfar é a scrollú ar leithligh.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Úsáid [Scroll](https://webc.site/zh/ui/Scroll) le haghaidh nascleanúint doiciméid, clár ábhair agus líne ama blag; fanfaidh na teidil agus an barra scagtha ar an mbarr. Nuair a sháraíonn an liosta an airde atá ar fáil, scrollaigh nó bog an t-íocshláinte go dtí limistéar an sleamhnáin chun an barra scrollaithe a fheiceáil. Nuair a athraítear an t-alt, scrollóidh an mír reatha isteach sa limistéar infheicthe.
- Rialaíonn `--nav-top` suíomh an ghléiste, le 82px á gcur ar leataobh mar rogha réamhshocraithe.
- Rialaíonn `--rail-gap` an spás bán ag an mbun, le 20px á gcur ar leataobh mar rogha réamhshocraithe. Ríomhtar an airde uasta tríd an dá shuim seo a tharraingt as `100dvh`.
- Cuiteanna [Menu](https://webc.site/zh/ui/Menu) agus [Timeline](https://webc.site/zh/ui/Timeline) stíleanna an choluim taobhach cheana féin. Féadfar [DocGrid](https://webc.site/zh/ui/DocGrid) a úsáid in éineacht le leagan amach ilcholum.
