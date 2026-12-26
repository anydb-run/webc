# Clár anuas roghnach le saighead

Rith `webc add DropChoice`. Oiriúnach chun modh amháin a athrú in aice le teideal seasta. Úsáideann an rogha reatha téacs gorm agus saighead SVG ar an taobh clé; nuair a osclaítear an clár arís, téann an fócas chuig an rogha reatha.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Logáil isteach le fón póca', ['Logáil isteach le pasfhocal', 'Logáil isteach le teachtaireacht téacs'], 0)
```

- Glacann `DropChoice(dom, pick_li, cls?)` le haisíompairí na roghanna i gceart; is é `BtnIco` stíl réamhshocraithe an ghnóthaithe a spreagann é.
- Socraíonn `init(title, label_li, index?)` ainm don léitheoir scáileáin, téacs na roghanna agus an t-innéacs roghnaithe ag tosú ón nialas. Roghnaítear an chéad rogha go huathoibríoch den chéad uair. Nuair a athraítear an teanga, is féidir an rogha a choinneáil trí an t-innéacs a fhágáil ar lár.
- Nuair a roghnaítear rogha, dúnfar an clár agus glacfar leis an aisíompóir chomhfhreagrach. Glacann na cnaipí treo suas agus síos le gluaiseacht an fhócuis; cealaíonn Esc. Baineann `unmount()` an cnaipe, an painéal agus na giniúnaí.
- Chun oibríocht aonair a dhéanamh, bain úsáid as [DropMenu](https://webc.site/zh/ui/DropMenu); chun gréasán de shainiúcháin a úsáid, bain úsáid as [DropGrid](https://webc.site/zh/ui/DropGrid).
