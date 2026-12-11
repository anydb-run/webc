# Estiloak eta lodurik gabeko diseinu-irizpideak

[Lg](../../ui/Lg/) diseinu-tokenetan, [Bg](../../ui/Bg/) jauzik gabeko kanbasuan eta [Btn](../../ui/Btn/) botoi-sisteman oinarrituta, estiloak sinple eta bererabilgai mantendu; ez eskuz idatzi gradientiak eta neurriak bikoiztuz.

## 1. Oinarrizko estilo-osagaiak eta aldagai-tokenak bererabiltea

- Behin eta berriz erabiltzen diren kolore-, gradiente- eta diseinu-parametroetarako, lehentasunez erabili `Lg`-k `:root`-ean definitutako aldagai nuklearrak (beharrezko balio lehenetsiekin, osagai baten aurrebista independentea bermatzeko); osagai bakar batek erabiltzen dituen balio bisual lokalak zuzenean idatzi osagaiaren `_.styl` fitxategian：
  - Kolore-mailak: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Azpimarrak eta iritzia: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Gainazalak eta izenburuak: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Diseinuaren erritmoa: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Botoi-estiloak JS-n bateratuta daude `import '../Btn/_.js'` bidez, eta klase-izenak bererabiltzen dira; debekatuta dago negozio-osagaietan edo `demo/_.styl`-n botoi-neurriak eta atzeko-argiak berridaztea:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: ohiko, kolore-nagusia eta abisu-botoiak
  - `.BtnC`: `44x44px` borobildu flotigailu-erramila botoia (`Back`, `I18nBtn`, `SearchBtn` partekatua)
  - `.BtnIco`: `32x32px` lerro-barneko ikono-botoia (automatikoki `flex-shrink: 0` apurketa eta lerro-aldaketa saihesteko)
- Orri edo osagai bakarraren arazketa-atekoa JS-tik `import '../Bg/_.js'` bidez jauzik gabeko soja-argi leunaren kanbasa bererabiltzen da; ez gradientuen atzeko-argiak kopiatu eta itsatsi.

## 2. Eskualdea eta klase-izen-kontsaketa prebenitzea

- Estilo guztiak osagaiaren bereklase izen errotaren azpian idatzita daude (adib. `.Card`, `.Tab`, `.Box`).
- Osagaiaren barneko ume-elementuen klase-izenek ezin dute inola ere beste osagaien klase-izen errotarekin izen berea izan, konposaketa eta muntakian estilo-uhintzea saihesteko:
  - `Box` elkarrizketaren eduki-azalak `.BoxCard` erabiltzen du, `Card` osagaiaren `.Card`-rekin ez du izen bera
  - `Tab` etiketa-barra `.TabNav` erabiltzen du, `Nav` osagaiaren `.Nav`-rekin ez du izen bera (`pointer-events: none` erortzea saihesteko)
  - `Scroll` demo sarruak `.Item` erabiltzen du, `.Card`-rekin ez du izen bera
- `_.styl` edo `demo/_.styl`-n osagaien arteko `@import` debekatuta dago; menpeko estiloak JS-tik `import '../Other/_.js'` bidez automatikoki ekarri ohi dira.

## 3. Jauzik gabeko likido-beiraren diseinu-xehetasunak

- Kartela zurik gabe: edukiak `Bg` fluid-kanbasaan zuzenean formatatzen dira, kartela zuria handiak eta zutabe zuri oso-zabalak saihestuta.
- Beheranzko menuak [Select](../../ui/Select/)-en `.SelMenu` beira lausotuko irtengune pertsonalizatua erabiltzen du, nabigatzailearen jatorrizko marko beltzeko `<select>` menua zuzenean agertzea eragozteko eta itxura kaltetzea saihesteko。
- Mugikorrarekiko lerrokatze-xehetasunak:
  - Bilaketa pop-up-eko zerrenda-edukiari `.CardLi` eta goiko sarrera-kaxari `.SearchHead` ezker-eskuin ertzetan zero-desbideratutako lerrokatzea mantentzen dute
  - Mugiko bilaketa pop-ua goialdera lerrokatzen da teklatu leuna saihesteko; sarrera-itxuraren tamaina `16px` baino txikiagoa ez izan, iOS-en auto-hurbilketa saihesteko
  - Pantaila estuaren sareak automatikoki zutabe bakarrera bildu egiten da, orriaren `scrollWidth <= innerWidth` bermatuz

## 4. Stylus, letra-tipografia eta baliabideen idazketa-arauak

- Debatatuta dago osagai arruntekin eta `demo/`-ko `.styl` fitxategiekin `font-family` ezartzea; webgune osoko letra-tipografia aldakorrak linean [site.nt](../../site/site.nt)-ren `css:` eremutik injeztatzen dira batera (lehenetsiz, `18s` letra-paketearen `t` sans-serifa eta `c` monoespazioa kargatuz); [Bg](../../ui/Bg/)-k `@layer base` bidez ezartzen ditu batera letra-tipografia globala, formulario-elementuen letra-tipografia-ondorengotza eta `.Mono` monoespazioko tresna-klasea (monoespazioko erakustapenak edo sarrerak batera `Mono` klasearekin markatu, edo erabili `<code>`/`<pre>`)。
- CSS erabilera estandarrak idatzi, ez `-webkit-` aurrizkia eskuz idatzi; pixeleko neurriak zenbaki osoko `px` izan behar du ahal bada.
- Stylus-ek oinarrizko txertaketa eta aldagaiak soilik erabiltzen ditu; funtzio pertsonalizatuak edo konposaketa konplexuak debekatuta daude.
- Osagaien ikonoak `ui/<Comp>/svg/`-n jartzen dira, eta `_.styl`-en `./svg/xxx.svg` bide erlatiboarekin erreferentziatzen dira; `webc dl` eta `webc pub` automatikoki eskanatu, barnean jarri edo ateratu eta bikoizkeria kentzen dute.
