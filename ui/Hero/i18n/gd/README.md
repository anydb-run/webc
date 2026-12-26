# Sgeama freagairteach a' chiad sgrion air an duilleag-dhachaigh

Air an sgrion fharsaing, tha an tiotal, am mìneachadh ghoirid agus na putanan gnìomha air an taobh chlì, agus am bratach air an taobh dheas. Air an sgrion thana, tha am bratach agus an tiotal taobh ri taobh am meadhan, agus tha am mìneachadh ghoirid agus na putanan a' gabhail lìn aca fhèin. Nuair a th' agad an sgeama a' dol tarsainn, tha na nòdan tùsail agus adhartas nan gluasadan ga chumail.

## Eisimpleir ceangail

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Paradiginn ùr leasachaidh air a chruthachadh airson inbheachd nàdarra</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Na toraidhean uile</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dòchaidean</a>
      </div>
    </div>
  </div>
</section>
```

## Prìomh phuingean cleachdaidh

- Tha na toraidhean a' toirt seachal stoidhle a-mhàin, chan eil feum air gnìomh ceangail a ghairm. Faodaidh am bratach a bhith na dhealbh, no na chomhar aig a bheil cànvas ann. Tha eadar-ghnàthachadh agus glanadh os cionn an cleachdaiche.
- Faodar am mìneachadh ghoirid agus an raon gnìomh a dhìochuid. Air an sgrion thana, tha dà phutan co-ionann ann fad, agus tha putan singilte a' lìonadh an raon gnìomh. Faodaidh teacsa fada a dhol tarsainn lìn.
- Air an nòd freumha, cuir `--hero-title` agus `--hero-title-sm` gus meud an t-sgrìobhaidh-tiotal a ghlacadh air an sgrion fharsaing agus an sgrion thana. Tha am prìomh phutan a' leantainn `--bg-main`.

## Cleachd an t-sionnasaiche branda

Cuir `Branded` ris a' nòd fhreumha, cleachd `<h1><span>ainm bhranda</span></h1>` gus teacsa an tiotal a chumail, agus suidhich `--hero-aspect` gu co-mheas farsaingeachd a' chomharra-branda. Tha stòr-SVG a' chomharra-branda air a tharraing a-steach tro JS `?raw` agus air a ghluasad gu [Word3d](../../../Word3d/i18n/zh/README.md); chan eil `--hero-word` air a chleachdadh tuilleadh. Air sgrion chaol, thoir air falbh an eadar-ama bhon leud iomlan, roinn air co-mheas farsaingeachd a' chomharra-branda is aon, gus àirde choitcheann an icon is a' chomharra-branda a lorg. Ma tha geàrradh tairgseach co-ionann ann air na ceàrnagan ceithir air an icon, suidhich `--hero-inset` gus co-mheas a' ghearraidh aona-shlios a chomharrachadh. Air sgrion farsaing, tha an icon air a rèiteachadh a-rèir àirde an t-susbaint air a' chli, agus tha an meud air a chuingealachadh nuair nach eil spàs gu leòr ann. Clò-bhualadh agus modh datha fòirneanta seallas an tiotal tùsail.

Tha `--hero-wide` is `--hero-narrow` a' smachd a chur, gu h-àraid, air leud as motha roinn teacsa sgrion fheadhainn an t-Sinise is air leud as motha an t-susbaint gu lèir air sgrion chaoile. Bidh an geàrr-theacs a' cleachdadh `--hero-ink` is `--hero-edge` gus dath a' chlàr is dath na h-oir ìosala a smachdachadh. Bidh an teamplad a' toirt seachad `--hero-chars` aig a' nòd freumha mar luach toisich a' chiad sgrion, a rèir fada an t-atharrachaidh làithich; nuair a chuirear `heroView` an sàs, gheibhear an co-phàirt sgrìobh phrìollach [textFit](../../../textFit/i18n/zh/README.md) còigheadh cuideachd, agus bidh e a' cleachdadh tomhas cainbh oif-shgrion is plana dynamic gus `--hero-size` as fheàrr a' freagairt leud gach cànain a dh'obraich a-mach gu fèin-ghluaiseachd. Tha caractaran làn-mhèid an t-Sinise aig 16 pixeil as lugha, 22 pixeil as motha air sgrion chaoile, 26 pixeil as motha air sgrion fheadhainn, agus bidh abairtean goirid air an cothromachadh le fànais eadar caractaran.

Nuair a tha e a' feum gluasad leis an icon, cleachd structar tiotal [Comharra-branda 3D](../../../Word3d/i18n/zh/README.md). Tha ìomhaigh chùlaing staitigeach air a toirt a-steach le [Stage3d](../../../Stage3d/i18n/zh/README.md) tro JS agus air a cheangal rè ùine. Tha [Teacsa 3D](../../../Text3d/i18n/zh/README.md) a' mearachadh loidhnicheann ann an òrdugh leughaidh, a' dathachadh syncraichte ris a' chomharra-branda. Nuair a thathar a' dùnadh nan buaidhean dinimigeach, seall an eadar-theachd tùsail.
