# Stíla- og óaðfinnanleikarreglur

Byggðu á hönnunartáknunum í [Lg](../../ui/Lg/)、óaðfinnanlegu teiknimottunni í [Bg](../../ui/Bg/) og hnappakerfinu í [Btn](../../ui/Btn/). Haltu stílunum einföldum og endurnýtanlegum og forðastu að handrita litaþrep og stærðir aftur.

## 1. Endurnýta grunnstílíhluta og breytutákn

- Fyrir liti, litahlutu og uppsetningarfæri sem endurnýta á á mörgum stöðum skal fyrst og fremur nota kjarnabreytur sem skilgreindar eru á einfaldan hátt í `:root` með `Lg` (með varúðargildum til að tryggja sjálfstæða forskoðun einstakra íhluta); staðbundin sjónræn gildi sem aðeins eru notuð í einum íhlut skulu skrifað beint í `_.styl`-skrá íhlutarins:
  - Litastig: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Aðaláhersla og viðbragð: `var(--c-main, #0071e3)`、`var(--c-ok, #0a7c50)`、`var(--c-err, #dc2626)`
  - Yfirborð og fyrirsagnir: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Rítmur í uppsetningu: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Hnappastíll er sameiginlegur í JS með `import '../Btn/_.js'` og flokkarnir endurnýttir; bannað er að endurskrifa stærð og bakgrunn hnappa í atvinnueiningum eða í `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: venjulegir, lykil- og ávarpshnappar
  - `.BtnC`: `44x44px` kringlótt fljótandi verkfærihnappur (sameiginlegur fyrir `Back`, `I18nBtn`, `SearchBtn`)
  - `.BtnIco`: `32x32px` innlínuskynningarhnappur (sjálfvirk `flex-shrink: 0` til að forðast þjöppun og línumskipti)
- Bakgrunnur fyrir síðu eða einstaka einingu í prófunartíma er endurnýtur samkvæmt JS `import '../Bg/_.js'` fyrir nauslausa séð mjúklyskiskjána; ekki klippa og límra gradient bakgrunda.

## 2. Skýli og flokknafjöldun

- Allur stíll er að finna undir rót-flokknum sjálfum einingarinnar (t.d. `.Card`, `.Tab`, `.Box`).
- Flokknöfn undirstilla í einingu má aldrei vera slík og röt flokkarnir annarra eininga, til að forðast stíllagflækju við sameiginlegan festing:
  - `Box` poppum-skerm notar `.BoxCard`, ekki sama nafn og `.Card` í `Card` einingunni
  - `Tab` flipaborð notar `.TabNav`, ekki sama nafn og `.Nav` í `Nav` einingunni (að forstjást frá því að erfast `pointer-events: none`)
  - `Scroll` sýnishlutir nota `.Item`, ekki sama nafn og `.Card`
- Þversíðulegt `@import` í `_.styl` eða `demo/_.styl` er bannað; tengd stilling er sjálfvirklega innfelld með JS `import '../Other/_.js'`.

## 3. Naumur fljótandi glashönnun smáatriði

- Fjarlægðu stórum hvítum kassaþreka: innihald er beint sett á `Bg` flæðiskjána, til að forðast þyngjar hvíta bakgrunnsskjálgíg og fullbreidd hvíta efstu slóð.
- Fellivalsmený notar sérsniðinn, óskýran flotahlekk `.SelMenu` úr [Select](../../ui/Select/) til að forðast að upprunalegt svart `<select>`-mený vafrans birtist beint og raski áferðinni.
- Farsíma og samstilliðar smáatriði:
  - Listakassi `.CardLi` inni í leitarpoppum og efsti inntakskassi `.SearchHead` halda núlláflegri vinstri-hægri jaðarlínu
  - Farsíma leitarpoppum er efst samstilltur til að undfara mjúkum lyklaborðum, inntakskassastærð er ekki minna en `16px` til að forðast sjálfvirkri stækkan við iOS
  - Þrengir skjölkerfi sjálfvirklega hryngræði í einn dálk, til að tryggja að `scrollWidth <= innerWidth` á blaðinu

## 4. Kröfur um ritun í Stylus, leturgerðir og auðlindir

- Bannað er að skilgreina `font-family` í `.styl`-skráum venjulegra íhluta og í `demo/`; allar breytilegar netleturgerðir á heildarsíðunni eru innleiddar samræmt með `css:`-reigninni í [site.nt](../../site/site.nt) (sjálfgefið er að hlaða `t`-óserífleturgerð og `c`-jafnbreiddaleturgerð úr leturgerðapakka `18s`); [Bg](../../ui/Bg/) stillir með `@layer base` samræmda grunnleturgerð allrar síðunnar, arftöku leturgerða fyrir eyðislikaformselement og jafnbreiddarverkfæri flokkinn `.Mono` (við sýningu eða innskráningu í jafnbreidd skal alltaf bæta við flokknum `Mono` eða nota `<code>`/`<pre>`).
- Skrifðu staðlaðar CSS eiginleika, ekki handskrifað `-webkit-` forskeyti; pixlar stærð skulu vera heiltölu `px` þar sem hægt er.
- Stylus notar aðeins grunn inndragningu og breytur; sjálfbundnar fall eða flóknir blendingar eru bannaðir.
- Einingatákn eru sett í `ui/<Comp>/svg/`, vísuð í með `./svg/xxx.svg` hlutlæga slóð í `_.styl`; `webc dl` og `webc pub` skanna, felja inn eða draga út og fjarlægja tvíföldun sjálfvirklega.
