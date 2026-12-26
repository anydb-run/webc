# Scaoil an ciseal snámhtha in aice leis an gcnaipe gníomhachtaithe agus bainistigh an t-am a dhúnfar é

Ar fáil le hathúsáid ag Select, SelectSearch, DropMenu agus InputDate. I gcomhar le stíl LgPanel de chuid Lg, coinnítear imeall, cúinne chruinn, cúlra agus scáth comhsheasmhach. Úsáideann an ciseal snámhtha barrshraith an bhrabhsálaí chun é a chosaint ó ghearradh ag coimeádán scrollaithe. Is é an t-údar glaoch atá freagrach as an ábhar, an ról, na heachtar gníomhachtaithe agus an fócas tar éis oscailte.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- Tá `root` ina choimeádán don ghnaipe gníomhachtaithe `trigger` agus don chiseal snámhtha `menu`. Is féidir an ceathrú paraiméadar a úsáid chun an t-eilimint suímh a shonrú; is é an cnaipe an luach réamhshocraithe.
- Is féidir leis an gcúigiú paraiméadar `fit(menu, width, height)` méid an ghréid a choigeartú de réir leithead an líne sheachtraigh agus na hairde atá ar fáil, agus tugtar tosaíocht do thaispeáint thuas.
- Úsáidtear `isOpen()` chun staid a sheiceáil. Léiríonn `aria-expanded` an ghnaipe gníomhachtaithe an staid leathaithe; is féidir stíl an chisil snámhtha a roghnú le `:popover-open`. Athshuímhíonn `position()` an ciseal tar éis athrú ar an ábhar.
- Dúnann `close()` é, agus tabhairtear an fócas ar ais don ghnaipe freisin le `dismiss()`. Tá brú Esc coibhéiseach le `dismiss()`. Dúnfar é nuair a chliceáiltear lasmuigh, nuair a bhogtar an fócas amach, nuair a scrollaítear an t-eilimint sheachtrach, nó nuair a athraítear méid na fuinneoige.
- Dúnann `unmount()` é agus ghlanaidh sé na éisteachtaí; bainfidh an t-údar glaoch an nod amach.
