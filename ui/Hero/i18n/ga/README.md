# Leagan chéimseach an chéad scáilín ar an bpríomhpháirc

Ar an scáilín leithead, cuirtear an teideal, an cur síos gearr agus na cnaipeanna gníomha ar an taobh clé, agus an logo ar an taobh deas. Ar an scáilín caol, tá an logo agus an teideal i gcomhad láir, agus tá an cur síos gearr agus gach cnaipe ar scagáil ar leith. Nuair a athraítear an leagan, coinnítear na nodanna as dtú agus próagrás na seanúim.

## Sampla ceangail

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Paradigme fhorbairt nua a rugadh le haghaidh inochtobhairt nótúil</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Gach comhpháirt</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Doiciméadú</a>
      </div>
    </div>
  </div>
</section>
```

## Pointí úsáide

- Ní sholáthraíonn an comhpháirt ach stíl; níl gá le feidhm ghreamaithe a ghrabáil. Is féidir leis an logo íomhá a bheith, nó comhroinne aon chásán leis. Bíonn an t-úsáideoir in áirithe as an idirlíon agus as glanadh.
- Is féidir an cur síos gearr agus an cheann gníomha a shlánú. Ar an scáilín caol, tá dhá chnaipe ar leithead cothrom, agus líonann cnaipe amháin an cheann gníomha go hiomlán. Is féidir téacs fada a chur ar scagáil eile.
- Socraigh `--hero-title` agus `--hero-title-sm` ar an nód fréamhach chun méid an fhónta teidil ar an scáilín leithead agus ar an scáilín caol a athshocrú. Leanann an cnaipe príomha ar aghaidh le `--bg-main`.

## Úsáid lógó an bhranda

Cuir `Branded` leis an nód fréamh; úsáid `<h1><span>ainm na márc</span></h1>` chun téacs an teidil a choinneáil, agus socraigh `--hero-aspect` mar chóimheas leithead-airde an fhocalchomhartha. Iompórtáiltear foinsechód SVG an fhocalchomhartha trí JS `?raw` agus seoltar chuig [Word3d](../../../Word3d/i18n/zh/README.md); níl `--hero-word` in úsáid a thuilleadh. Ar scrín anghair, gearraítear an spású as an leithhead iomlán, roinn ar chóimheas leithead-airde an fhocalchomhartha is a haon, agus faigh airde choithiann don deilbhín agus don fhocalchomhartha. Má tá spásáil thruamhach chomhionann ar an gceithre thaobh ag an deilbhín, sonraigh le `--hero-inset` an cóimheas seachrán ar thaobh amháin. Ar scrín leathan, socrítear an deilbhín de réir airde ábhair an taobh clé, agus sriantaítear an mhéad nuair nach leor spás ann. Ag clóphriontáil agus i mód dathanna oráilte, taispeántar an teideal bunaidh.

`--hero-wide` agus `--hero-narrow` a rialaíonn, faoina n-ainneoin, leithead uasteoranta réigiún an téacs ar scáthán leithead sa tSínis agus leithead uasteoranta an ghrúpa ábhair ar fad ar scáthán tanaí. Ritheann an réamhrá `--hero-ink` agus `--hero-edge` chun dath an dromchla agus an leac a rialú. Cuirtear `--hero-chars` ar fáil ag an bun-nód de réir fhad an aistithe reatha mar luach tosaigh don chéad scáthán; nuair a chuirtear `heroView` i bhfeidhm, ceanglaítear comhpháid ríomhphéire glan [textFit](../../../textFit/i18n/zh/README.md) in aice láimhe, agus ríomhtar go huathoibríoch `--hero-size` atá is oiriúnaí do leithead gach teanga trí thomhás ar chnuasán as-scáthán agus pleanáil dhinimiciúil. Is é 16 picteil an tairse íochtán do charachtair lánach Sínise, 22 picteil an t-uaschúis ar scáthán tanaí, 26 picteil ar scáthán leithead, agus aghaidh na mbréaga giorra le spásáil idir-charachtair.

Nuair a theastaíonn gluaiseacht leis an deilbhín, úsáid struchtúr an teidil ó [Focalchomhartha Tríthuiseach](../../../Word3d/i18n/zh/README.md). Cuirtear an íomhá cúlaithe statach isteach trí JS ó [Stage3d](../../../Stage3d/i18n/zh/README.md) agus mhontaítear de réir mar a theastaíonn. Léasann [Réamhrá Tríthuiseach](../../../Text3d/i18n/zh/README.md) na línte de réir an ord léinn, i gcomhghaolú datha leis an fhocalchomhartha. Nuair a dhíchuirtear éifeachtaí dinimiciúla, taispeántar an t-aistriúchán bunaidh.
