# WebC · Frèam Chom-pàirtean-lìn

Siostam chom-pàirtean-lìn gnìomhach gun fhreum, gu tur beag, còmhla ri slabhraidh-innleadaireachd iomada-chànan airson làrach stèidh a thogail.

Tha gach modul ann an earrach neo-eisimeach a' cumail a' chòd tùsail, stoidhlichean, buaidh iomada-chànan is aon-adh ro-sheallaidh; ghabhaidh e a bhith air a thogail mar thoraidhean ESM tùsail gun dàimh npm, air an luchdadh a-nuas is an cur às no air an cur a-steach tro sheòladh-lìn.

Stèidhichte air [oxc-parser](https://www.npmjs.com/package/oxc-parser), ath-sgrìobhadh gairmean `$i18n` aig àm togail: nuair a tha thu a' leasachadh, gheibhear facail a-rèir ainm euchar; nuair a tha thu a' leaghadh, a-rèir earrach; nuair a chuireas tu cànan an àite eile, ath-nuadhachadh teacsa an eadar-aghaidh ann an àite.

## Tòisich gu luath

Cuir a-steach innealan còmhdal-lìne coitcheann (feumaidh [Bun](https://bun.sh/) a chur a-steach an toiseach):

```sh
bun i -g @webc.site/cli
```

Tòisich làrach, cruthaich com-pàirtean, ro-shealladh ionadail, cuir a-steach com-pàirtean poblach a-rèir feum is tog làrach stèidh:

```sh
# Tòisich làrach ùr ann an ceann-làraich an raoin-obrach (clònadh/ùrachadh co-shìnte de webc agus skill, agus ceanglaichean bog fèin-obrachail)
webc init my-site

# Cruthaich scaffolding airson co-phàirt ùr
webc new Alert

# Tòisich làrach-taisbeanaidh no ro-shealladh aon chom-pàirt (tràchd air http://127.0.0.1:3000)
webc dev
webc dev Copy

# Luchdaich a-nuas com-pàirtean poblach is na dàimhean aca gu ext/webc (gun atharrachadh air package.json)
webc add Copy Toast

# Togail dà-thàimhe paca com-pàirt neo-eisimeach (dist/dl airson còd tùsail a luchdadh a-nuas, dist/pub airson cur a-steach trè seòladh-lìn is paca npm)
webc dl
webc pub

# Tog is ro-sheallaich làrach stèidh
webc site --preview
```

Faodaidh na toraidhean togail àrnaid an dàrna ceum a chur a-steach gu dìreach ann am brabhsair no còd taobh aghaidh (com-pàirtean stoidhille glan airson cur a-steach taobh-bhuaidh a-mhàin):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Nuair a tha thu a' leasachadh taobh a-staigh an stòrais tùsa WebC:

```sh
bun i
bun dev
bun test
```

## Slighe nan sgrìobhaidhean

Tòiseachadh luath:

- [Cruthachadh is leasachadh làrach](./start/init.md): Cuiridh innealan a-steach, tòisich làrach, buaidh earrachan is òrdughan leasachaidh ionadail
- [Suidheachadh làrach is eagrachadh sgrìobhaidhean](./start/site.md): Sligheachd `site.nt`, buaidh `index.nt` is `name.md` cuairteachadh teòthain
- [Ath-ghiùlan com-pàirtean is riaghladh lìnigean bog](./start/add.md): Ath-ghiùlan com-pàirtean poblach is dàimhean sgaoilte seach `webc add`

Leasachadh com-pàirtean:

- [Pròiseas leasachaidh com-pàirtean](./guide/dev.md): Arciteactar ath-ghiùlain ceithir-ùine, cruthachadh sgaffold, sgrìobhadh loidsig is pròiseas gabhail
- [Stoidhlichean is riaghailt dealbhadh gun chùis](./guide/styl.md): Siostam bhunait `Lg`/`Bg`/`Btn`, dìon an-aghaidh briseadh ainmean clas is riaghailt gualais leaghte
- [Comharrachadh demo is stiùireadh deuchainn](./guide/demo.md): Ro-shealladh gun chùl-taobh, iomada-chànan a-rèir feum, ath-nuadhachadh teòthach is lìosta ghabhail brabhsaire
- [Riaghailt iomada-chànan is sgrìobhaidhean aig àm togail](./guide/i18n.md): Cruth buaidh, maca `$i18n`, ùrachadh tùsan dàta dinamach is eadar-theangachadh fèin-ghnìomhach le `webc tran`
- [Duilleag nan com-pàirtean](../../ui/): Seòladh gach modul air a leaghadh is demo eadar-ghnìomhach beò

Togail is co-obrachadh:

- [Dàimh dà-thàimhe com-pàirtean is cur a-steach trè seòladh-lìn](./ship/pack.md): `webc dl`, `webc pub`, cur a-steach URL trè seòladh-lìn is togail buaidh neo-eisimeach
- [Togail is stèidheachadh làrach stèidh](./ship/deploy.md): Trì mhodhan `page`, `s3`, `app`, cruthachadh earrach is geata ron ghairm-chur
- [Co-obrachadh eòlais inntinn gràdhach is riaghailt Skill](./ship/skill.md): Cur a-steach fèin-ghnìomhach `webc.skill`, lìosta riaghailtean is lùb chuingealaichte co-obrachaidh

## Stactar paca is earrachan

- [@webc.site/3d](../../pkg/3d/): Dùmhlachadh seudar WGSL, luchdaiche Rspack is inneal dearbhadh WebGPU, faic [Sgrìobhaidhean innealan trì-thaobh](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): Sgaffold, deuchainn, eadar-theangachadh, dàimh dà-thàimhe, luchdadh com-pàirtean a-nuas is còmhdal-lìne làrach-togail, faic [Sgrìobhaidhean còmhdal-lìne](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): Toghlaiche craobh gramadair `$i18n`, sganadaire dàimh is dearbhadair paca-cànan `.nt`
- [@webc.site/pugc](../../pkg/pugc/): Toghlaiche teòthain aon-fhoirm Pug, a' gineadh HTML aghaidh-fhreum is modhan DOM àicheadh aghaidh-brabhsaire
- [@webc.site/rsbuild](../../pkg/rsbuild/): Plug-in [Rsbuild](https://rsbuild.dev/) a' cuimsich dearbhadh Stylus, ginidair buaidh is atharrachadh togail `$i18n`
- [@webc.site/site](../../pkg/site/): Innle làrach stèidh is paca-bacadh iomada-chànan stèidhichte air Pug is Markdown, faic [Eadar-aghaidh togail làrach](../../pkg/site/i18n/zh/README.md)

Buaidh earrachan:

- `ui/<ainm modhail>/`: Gach modul sanasach is faodaidh a bhith air a chur an dàimh is a luchdadh a-nuas gu neo-eisimeach, air an roinn amon innealan JS glan (ainm beag-camell), stoidhlichean bun (aon-adh camell mòr stoidhille glan le taobh-bhuaidh) is com-pàirtean eadar-ghnìomhach/sgrìobhadh/trì-thaobh (camell mòr, a' gabhail a-steach `demo/` is `i18n/<cànan>/`). Faic [Duilleag nan com-pàirtean](../../ui/) airson a' lìosta gu lèir.
- `site/`: Uibh stèidhe a' làrach-taisbeanaidh, stèidhichte air [site.nt](../../site/site.nt) is teòthainn Pug, a' cruinneachadh cnàmha-bhàn na làrach is eileanan eadar-ghnìomhach.

## Riaghailt Skill airson eòlas inntinn gràdhach

Tha an stòr co-roinnte riaghailteach `webc.skill` a' cruinneachadh riaghailtean mionaideach airson àidseantan prògramaidh; le bhith a' ruith `webc init my-site` no a' ruith `bun i` ann an làrach shìos-rathaid (a bhrosnaicheas `webc hook install`), thèid `../webc` agus `../skill` san fhearainn phàrant a clònadh/ùrachadh gu co-shìnte, agus cruthaichidh e ceanglaichean bog coimeasach gu fèin-obrachail. Faic [Co-obrachadh eanchainn-fhaisneachd agus Riaghailtean Skill](./ship/skill.md) airson liosta iomlan nan riaghailtean agus nam pròiseasan co-obrachaidh; mus tòisich thu air an leasachadh, faodaidh tu [Sgrùdadh luath air co-phàirtean togte](../../skill/ls.md) a leughadh gu dìreach.

## Deuchainn is dearbhadh

Cuir `bun test` is `bun run check` an gnìomh san earrach bun a' stòrais, a' cuairteachadh ath-sgrìobhadh `$i18n` aig àm togail, eadar-dhealaichte greadh dàimh, runtime gun chinn com-pàirtean, parser Markdown/MathML, togail dàimh dà-thàimhe is togail làrach stèidh. Faic [Riaghailt iomada-chànan is sgrìobhaidhean aig àm togail](./guide/i18n.md), [Togail is stèidheachadh làrach stèidh](./ship/deploy.md) is [Sgrìobhaidhean còmhdal-lìne](../../pkg/cli/i18n/zh/README.md) airson cleachdadh eadar-theangachaidh is stèidhachaidh.
