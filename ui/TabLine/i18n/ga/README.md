# Barra clibeanna le fo-réada gearra

Rith `webc add TabLine`. Tá sé oiriúnach chun idir roinnt radharcanna a athrú sa limistéar céanna, mar shampla "Léitheoireacht le déanaí" agus "Mo Chuid Is Fearr". Sainítear an clib reatha le téacs dorcha agus fo-réad gearr. Má theastaíonn painéal ábhair isteach nó má chaithfear an rogha a shábháil, féadfar [Tab](https://webc.site/zh/ui/Tab) a úsáid.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Taifid Léitheoireachta', ['Léitheoireacht le déanaí', 'Mo Chuid Is Fearr'])
```

- Mountaítear na clibanna in ord ag `TabLine(dom, value_li, active_val, onChange)`; féadfar uimhreacha nó stringeanna a úsáid mar luachanna. Déanann an leathanas an t-ábhar tosaigh a thaispeáint féin.
- Le `init(title, label_li)`, socraítear ainm rochtana na barra clibeanna agus téacs gach eilimint ag an am céanna. Nuair a athraítear an teanga, glaoitear air arís; coinneofar an eilimint roghnaithe agus an fócas.
- Athraítear an clib trí chliceáil air nó trí na cnaipí treo ar chlé agus ar dheis a bhrú; aistríonn `Home` agus `End` go dtí an chéad cheann agus an ceann deireanach. Nuair a athraíonn an luach roghnaithe, glaoitear ar `onChange(value, keyboard)`; ní gá aon luach a thabhairt ar ais. Léiríonn `keyboard` gur trí chnaipí treo nó trí na cnaipí tosaigh/deiridh a rinneadh an t-athrú, rud atá úsáideach chun an fócas a athbhunú tar éis foirm a atógáil.
- Le `setVal('saved')` déantar an rogha a athrú go gníomhach; le `setVal('saved', false)` ní dhéantar ach an stádas roghnaithe a shioncronú. Glaoitear ar `unmount()` sula n-éirítear as an leathanas.

Cuireann [Auth](https://webc.site/zh/ui/Auth) an comhpháirt seo in éineacht le [DropChoice](https://webc.site/zh/ui/DropChoice). Úsáideann an focal faire gléasáin agus an logáil isteach téacsainnise an clib chéanna, agus marcálann an roghchlár anuasach an modh atá i gcrích reatha.
