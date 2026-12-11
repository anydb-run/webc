# Rêzikên şêwe û sêwiranê yên bêkêmasî

Li ser bingeha tokenên sêwiranê yên [Lg](../../ui/Lg/), qada bêkêmasî ya [Bg](../../ui/Bg/) û pergala bişkojkan a [Btn](../../ui/Btn/), şêwe sade û ji nû ve bikaranînbar bimînin; gradyan û pîvanan ji nû ve bi destan binivîsin nekin.

## 1. Ji nû ve bikaranîna pêkhateyên bingehîn ên şêweyê û tokenên guhêrbar

- Ji bo reng, gradyan û parametreyên sêwiranê yên ku li gelek cihan tên bikaranîn, pêşî divê guhêrbarên bingehîn ên ku `Lg` di `:root` de bi awayekî kurt pênase dike bên bikaranîn (bi nirxên standard ên rezervê re, da ku pêşdîtina serbixwe ya her pêkhateyekê jî were piştgirîkirin); nirxên dîtbar ên herêmî yên tenê ji bo yek pêkhateyê tên bikaranîn, rasterast di `_.styl` a pêkhateyê de tên nivîsandin:
  - Astên rengan: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Rengên girîng û vegerandina danûstandinê: `var(--c-main, #0071e3)`、`var(--c-ok, #0a7c50)`、`var(--c-err, #dc2626)`
  - Rûerd û sernav: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Rîtma sêwiranê: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Şêweyên bişkojkan bi awayekî yekgirtî di JS de bi `import '../Btn/_.js'` werin importkirin û navên klasan ji nû ve bên bikaranîn; di pêkhateyên bazirganî an `demo/_.styl` de pîvan û paşxaneya bişkojkan ji nû ve binivîsin nekin:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: bişkojkanên asayî, yên bi rengê sereke û yên hişyariyê
  - `.BtnC`: bişkojka amûrê ya asoyî ya goşe-girtî bi pîvana `44x44px` (ji bo `Back`、`I18nBtn`、`SearchBtn` bi hevpar tê bikaranîn)
  - `.BtnIco`: bişkojka îkonê ya di nav rêzê de bi pîvana `32x32px` (bi xweber `flex-shrink: 0` tê sepandin da ku ji ber tengbûnê derbasî rêzek din nebe)
- Ji bo paşxaneya testkirina rûpel an pêkhateyekê bi awayekî yekgirtî di JS de `import '../Bg/_.js'` bi kar bînin û qada sêwiranê ya hevrîşimî ya nerm û ronahî ji nû ve bikaranîn; paşxaneyên gradyanî kopî nekin û nelêkin.

## 2. Sînorên bandorê û pêşîlêgirtina nakokiyên navên klasan

- Her şêwe divê di bin navê klasa kokê ya pêkhateya xwe de were nivîsandin (wekî `.Card`、`.Tab`、`.Box`).
- Navên klasan ên hêmanên binpêkhateyî bi tu awayî bi navên klasên kokê yên pêkhateyên din re wekhev nabin, da ku dema bi hev ve tên girêdan bandorên şêweyê li ser hev nekevin:
  - Qalibê naveroka dergehka `Box` divê `.BoxCard` bi navê xwe bi kar bîne, ne ku bi `.Card` a pêkhateya `Card` re wekhev be
  - Rêza tabên `Tab` divê `.TabNav` bi navê xwe bi kar bîne, ne ku bi `.Nav` a pêkhateya `Nav` re wekhev be (da ku `pointer-events: none` neyê mîrasgirtin)
  - Hêmanên nîşandana `Scroll` divê `.Item` bi navê xwe bi kar bînin, ne ku bi `.Card` re wekhev bin
- Di `_.styl` an `demo/_.styl` de `@import` di navbera pêkhateyan de qedexe ye; şêweyên pêwîst bi awayekî yekgirtî bi `import '../Other/_.js'` di JS de bi xweber tên hilanîn.

## 3. Hûrguliyên sêwirana camê ya şil û bêkêmasî

- Navçeperandina qutiyên spî yên mezin rake: naverok rasterast li ser qada herikbar a `Bg` were rêxistinkirin; panelên spî yên qalind û şerîta jorîn a spî ya li seranserê rûpelê ji holê rakin.
- Ji bo menûya daketinê, qata herikbar a şîşeya mat a xwerûkirî ya [Select](../../ui/Select/) bi navê `.SelMenu` were bikaranîn; dûr bikevin ku menûya xwecî ya çarçova reş a `<select>` a gerokê rasterast xuya bibe û hîsa kalîteyê xerab bike.
- Hûrguliyên mobîl û hevrêzkirinê:
  - Di dergehka lêgerînê de, konteynera lîsteyê ya `.CardLi` û qada têketinê ya jorîn a `.SearchHead` divê xetên aliyên çep û rastê bêyî tu deviyasyonê bi hev re bên hevrêzkirin
  - Di mobîlê de dergehka lêgerînê divê li jorê were hevrêzkirin da ku ji klavyeya nermalavî dûr bimîne; mezinahiya tîpên qada têketinê divê ji `16px` kêmtir nebe, da ku iOS wê otomatîk mezin neke
  - Di ekrana teng de tor bi xweber dibe yek stûn, da ku `scrollWidth <= innerWidth` ya rûpelê bê parastin

## 4. Pêdiviyên nivîsandina Stylus, tîpan û çavkaniyan

- Di `.styl` a pêkhateyên asayî û ya `demo/` de danîna `font-family` qedexe ye; tîpên guhêrbar ên serhêl ên tevahiya malperê bi qada `css:` a [site.nt](../../site/site.nt) bi awayekî yekgirtî tên xistin (bi awayê standard pakêta tîpan a `18s` bar dike: tîpa bê-serif `t` û tîpa bi firehiya wekhev `c`). [Bg](../../ui/Bg/) bi rêya `@layer base` tîpa giştî, mîrasgirtina tîpê ya kontrolên formê û pola amûrî ya bi firehiya wekhev `.Mono` bi awayekî yekgirtî diyar dike (ji bo nîşandan an têketina bi firehiya wekhev, pola `Mono` were zêdekirin an `<code>`/`<pre>` were bikaranîn).
- Tiştên CSS yên standard binivîsin û pêşgirên `-webkit-` bi destan binivîsin nekin; pîvanên pikselê heta ku gengaz e wekî hejmarên tam ên `px` binivîsin.
- Di Stylus de tenê indantasyona bingehîn û guhêrbar bi kar bînin; fonksiyonên kesane an miksên tevlihev qedexe ne.
- Îkonên pêkhateyan di `ui/<Comp>/svg/` de bihêlin û di `_.styl` de bi rêya rêça nisbî ya `./svg/xxx.svg` wan referans bikin; `webc dl` û `webc pub` wê bi xweber wan bipelînin, navxweyî bikin an derxin û dubareyên wan ji holê rakin.
