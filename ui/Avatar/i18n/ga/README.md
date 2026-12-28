# Grunnchomharc Ciorclach

Rith `webc add Avatar`. Taispeánfar an grunnchomharc i liosta na gcuntas nó sa phróifíl phearsanta; gearrfar an íomhá ina ciorcal ón lár.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` naiscíonn an íomhá agus tugann sé ar ais feidhm dí-naiscithe. Má tá leasainm in aice leis an íomhá cheana féin, laisítear an t-alt-tekst.
- Mura bhfuil seoladh an ghrunnchomhairc ann, ní gá é a nascadh. Má theipeann ar an íomhá a luchtú, baineann an comhpháirt féin uaithi; ní thaispeántar an chéad
- Is féidir le statavata staitiúil an allgas ainmnithe `avatarClass(dom, cls, alt?)` a úsáid. Cuir `background-image: url('./svg/sunset.svg')` ar `.Avatar.Sunset`, agus is leor glaoch a dhéanamh ar `avatarClass(host, 'Sunset', 'Mira')`. Is feidhm díleábhaithe é an luach a fheiceáil freisin.
- Is í 40 picteil an téadhamh i gcoitinne; is féidir an méid a choigeartú trí `--avatar-size` a shocrú ar an gcomhrlann. Glaoch `unmount()` nuair a bhíonn tú ag éirí as an leathanach.

Úsáideann [Auth](https://webc.site/zh/ui/Auth) seoladh statavata roghnach ón gclár cuntas. Tá an statavata ag deireadh ró an chuntais. Úsáideann statavata cuntas logáilte amach scagair liathscáile, agus coinnítear dath bunaidh na gcaunta eile.
