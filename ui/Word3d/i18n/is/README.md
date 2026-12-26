# Þrívítt orðmerki samstillt við táknmynd

Samega WebGPU-tæki, peitur-inntak og ramarhring með aðalmerkinu. Orðmerki og lýsing teiknast samstillt, strik fyrir strik; fyrst eru skáar línum lögðar á tvívítt undirlag. Undirlagið heldur stöðum, en miðlaga þynningur og hærra efri þrívíð rammi rísa upp sem holur rammi; svo fylgir hægt flæði í mislögum. Þegar efnislegir hlutir fara aftur á upprunalegan stað, bleikum undirlagið út. Ef sýnir eða hressir hvaða línu sem er, bylgja báðar línurnar saman í sömu staðsetningu og merkið hallast samhliða.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

Setjið einungis `--hero-aspect` (hátt/breidd hlutfall sýniskjas) á forðemi. Orðmerks-SVG upprunakóði er innfluttur í JS með `?raw`; litur og línumót eru sendur inn með `theme` stilli. `--hero-word` er ekki lengur í notkun. Sjá [Hero](../../../Hero/i18n/zh/README.md) varðandi titil- og lýsingarsetningu.

- SVG-stafformkröfur: Allir stafir frá vinstri til hægri samsettir í sömu stiku, boga liggja nálægt útlimögnuninni, aðeins með afstæðum hnitum `M/L/H/V/Q/Z` og lokaðri stiku, lárétt svæði ekki yfirþekkt. Þrjátunglaga lóðréttur litablag (0%, 55%, 100%); fyrsta `<use>` ákvarðar klemmuþykkt og hliðarlita með `y`, seinni teiknar stafborð, allir litir í sex tölustafa hex.
- Samtímis fall `track(out, pose)`: skrifar inn vikur sem [glýfþættir](../../../wgpu/draft/letter.js) skilgreina og returnar framvindu [3D-yfirlits](../../../Text3d/i18n/zh/README.md) (0 til 1).
- [Mótunarframvinda](../../js/form.js) kallar sjálfgefið á `form(out, t)`, þar sem `t` er heildarframvindan frá 0 til 1. Þegar fylgja þarf samsetningu eða sundursetningu íkonsins skal kalla á [samsetningarfall](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` og `assembly(out, time, paper, face, written = 1)`. `assembly` skilar `FORM`; senda má það beint í kynninguna til að skrifa samstillt, og `written` tilgreinir tímann þegar skrifun lýkur.
- `HATCH` stýrir umfangi hallslóðanna í grunnlaginu, `GAP` og `SPACER` stjórna bili milli þétta og vætingu í miðlaginu, `FRAME` stýrir þykkt hólrafsins í efra hluta án hallslóða, `FILL` stýrir aðaluppþjöppuninni, `LAYER` stýrir fjarlægð milli leturflötunnar og grunnlagsins. `CLEARANCE` í [skuggastillingum](../../js/projection.js) eykur aðeins flutningshátt aðaltitils, í einingum af letuhæð.
- `SWEEP` stjórna útbreiðslu brettaflats. `PULL`, `DUST` og `CLOCK` stjórna álagi og efnisgreindum á hliðinni næst merkinu; þau renna á núll í kyrrstöðu.
- Orðmerki og þrívíð lýsing styðja við samhliða upphafsetning; eftir að stillingarnar hafa staðlað er hætt við að skila. Þegar hreyfigjörð er lokuð, farið er úr sýniskja eða tæki tapast, endurheimtist falinn stafur og fullkomin lýsing.
