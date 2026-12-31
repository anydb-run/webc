# Kanuni za Mitindo na Usanifu Usio na Mipaka

Kwa msingi wa alama za usanifu za [Lg](../../../ui/Lg/), jukwaa lisilo na mipaka la [Bg](../../../ui/Bg/) na mfumo wa vitufe wa [Btn](../../../ui/Btn/), uhakikishe kuwa mitindo ni rahisi na inaweza kutumiwa tena, bila kuandika upya mabadiliko ya rangi na vipimo kwa mikono.

## 1. Kutumia tena Vijenzi vya Mitindo ya Msingi na Alama za Vigezo

- Kwa vigezo vya rangi, mabadiliko ya rangi na mpangilio vinavyotumwa mara kwa mara, kipaumbele kitolewe kwa kutumia vigezo vya msingi vilivyoandikwa kwa mkali ndani ya `:root` kwenye `Lg` (yenye thamani chaguo-msingi za dharura ili kulinganisha uwezo wa kuangalia kijenzi kimoja kivyake); thamani za kimahiri za kuonekana zinazotumwa na kijenzi kimoja tu ziandikwe moja kwa moja ndani ya `_.styl` ya kijenzi hicho:
  - Mipaka ya rangi: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Usisitizaji na maoni: `var(--c-main, #0071e3)`、`var(--c-ok, #0a7c50)`、`var(--c-err, #dc2626)`
  - Majani na vichwa: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Milinganyo ya mpangilio: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Mitindo ya vitufe zinatolewa kwa usawa kupitia `import '../Btn/_.js'` katika JS na kutumia tena majina ya madarasa; hairuhusiwi kuandika upya vipimo na mandhari ya vitufe ndani ya vijenzi vya biashara au `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: vitufe vya kawaida, rangi kuu na tahadhari
  - `.BtnC`: kitufe cha zana cha duaradufu cha `44x44px` kinachotumika pamoja na `Back`、`I18nBtn` na `SearchBtn`
  - `.BtnIco`: kitufe cha ikoni cha ndani ya mstari cha `32x32px` (kinaweza `flex-shrink: 0` kiotomatiki ili kuzuia kubanwa na kuhamia safu nyingine)
- Mandhari za majaribio ya ukurasa au kijenzi kimoja zinatumia kwa usawa jukwaa la hariri lenye mwanga laini na lisilo na mipaka kupitia `import '../Bg/_.js'` katika JS; usikope na ulegeze mandhari yenye mabadiliko ya rangi.

## 2. Upeo na Kuzuia Mgongano wa Majina ya Madarasa

- Mitindo yote yaandikwe chini ya jina la darasa la mzizi la kijenzi lenyewe (kama vile `.Card`、`.Tab`、`.Box`).
- Majina ya madarasa ya vipengele vya ndani vya kijenzi hayakuruhusiwi kuwa sawa na majina ya madarasa ya mizizi ya vijenzi vingine, ili kuzuia mitindo kuchanganyika wakati wa kuunganisha vijenzi:
  - Kifaa cha maudhui cha dirisha la `Box` kitumie `.BoxCard`, kisitumie jina sawa na `.Card` ya kijenzi `Card`
  - Kitanda cha lebo cha `Tab` kitumie `.TabNav`, kisitumie jina sawa na `.Nav` ya kijenzi `Nav` (kuzuia kurithi `pointer-events: none`)
  - Vipengele vya onesho vya `Scroll` vitumie `.Item`, visitumie jina sawa na `.Card`
- Haikuruhusiwi kutumia `@import` kati ya vijenzi ndani ya `_.styl` au `demo/_.styl`; mitindo inayohitajika itolewe kiotomatiki kwa `import '../Other/_.js'` katika JS.

## 3. Maelezo ya Usanifu wa Kioo Kimiminika Kisio na Mipaka

- Ondoa vifungu vikubwa vya rangi nyeupe vilivyopingwa: panga maudhui moja kwa moja kwenye jukwaa la `Bg` lenye umiminika, badala ya kutumia paneli kubwa zenye mandhari nyeupe nzito na upau wa juu wenye ukanda mweupe unaofikia pande zote.
- Menyu zinazoshuka zimetumia tabaka la kioo-tupu la maandishi `.SelMenu` la [Select](../../../ui/Select/), ili kuegea menyu asili ya kivinjari yenye fremu nyeusi ya `<select>` kujitokeza na kuharibu mwonekano.
- Maelezo ya vifaa vya mkononi na upangaji:
  - Kwenye dirisha la utafutaji, kifaa cha orodha `.CardLi` na sehemu ya kuingiza ya juu `.SearchHead` lazima zilingane kabisa kwenye mistari ya pembeni ya kushoto na kulia bila mpungufuo wowote
  - Kwenye vifaa vya mkononi, dirisha la utafutaji liliangazwe juu ili kuepuka kibodi ya programu; ukubwa wa herufi wa sehemu ya kuingiza usiwe chini ya `16px` ili kuzuia iOS kuukua kiotomatiki
  - Gridi ya skrini nyembamba ijipangie kiotomatiki katika safu moja, ili kuhakikisha kuwa `scrollWidth <= innerWidth` ya ukurasa

## 4. Mahitaji ya uandishi wa Stylus, herufi na rasilimali

- Kudhibitishwa kuweka `font-family` ndani ya `.styl` za vijenzi vya kawaida na vya `demo/`; herufi zote zinazobadilika za mtandaoni za tovuti zote ziingizwe kwa pamoja kupitia uga wa `css:` wa [site.nt](../../../site/site.nt) (kwa chaguo-msingi, herufi ya sans-serif `t` na herufi yenye upana sawa `c` za kifurushi cha herufi `18s` zinaloadiwa), huku [Bg](../../../ui/Bg/) ikiweka kwa pamoja herufi za jumla, urithishaji wa herufi za vidhibiti vya fomu na tabaka la zana la herufi zenye upana sawa la `.Mono` kupitia `@layer base` (maonyesho au uingizaji wenye upana sawa zote zimeongezwa neno la `Mono` au tumia `<code>`/`<pre>`).
- Andika sifa za kawaida za CSS bila kuandika kwa mkono kifurushi cha `-webkit-`; vipimo vya urefu vya mitindo viwe tu kwa `px` (zizuie vipimo kama `rem`, `em`, `pt`, `cm`, isipokuwa asilimia `%` na masharti ya viewport `dvh`/`vw`), na ukubwa wa pikseli utumie namba kamili; `bun i` itaweka kioti ya git `pre-commit` kiotomatiki, na wakati wa kutoa mabadiliko itakagua kiotomatiki faili za `.styl`/`.css` zilizobadilishwa na kuonyesha vipimo visivyo halali.
- Stylus itumie tu urekebishaji wa msingi na vigezo; vifungu maalum au mseto changamano haviruhusiwi.
- Vichwa vya mstari uliofunguka, alama ya ukaribu na alama ya kufuta duara hutolewa na `Lg`, kwa kutumia `var(--ico-chevron)`, `var(--ico-check)` na `var(--ico-clear)` mtawalia. Tumia CSS kurekebisha mwelekeo, ukubwa na rangi. Kichwa kwa sasa kimeelekezwa kulia; vitufe vya kurudi na kwenda mbele vinahitaji kulinganishwa na mpangilio kutoka kulia kwenda kushoto.
- Ikonu zisizobadilika huzungushwa kwenye `ui/<Comp>/svg/`, na ikonu za maonyesho pekee huzungushwa kwenye `demo/svg/`. Mitindo hurejelea faili kupitia `url('./svg/name.svg')`; ikonu zenye rangi tumia `background-image`, na ikonu zinazobadilika rangi pamoja na maandishi tumia `mask-image` na `background-color currentColor`. JS hubadilisha tu majina ya darasa au vigezo vya kijiometri vinavyobadilika.

## 5. Kuchomeka na kugawa SVG

- Kutekeleza `bun i` kwenye ghala hili huita kioti ya `pre-commit` kiotomatiki. Wakati wa kutoa mabadiliko, SVGO huchomeka tu SVG zilizohifadhiwa kwa muda, huku ikidumisha ID za vipengele na njia zilizotengana. Ikiwa faili ile ile bado ina mabadiliko yasiyohifadhiwa kwa muda, kioti hutengeneza tu sehemu ya kuanda. SVGO haitekelezwi wakati wa maendeleo, ujenzi wala uendeshaji kwenye kivinjari.
- Rejelea faili za SVG moja kwa moja, bila haja ya kuandika Base64 au kufanya uhamishaji. Zana ya ujenzi huingiza michoro ndani na kugeuza kuwa Data URL ya maandishi, hikihamisha herufi kama `#` rangini na `%` ukubwani, na kudumisha `#id` iliyo baada ya jina la faili.
- `webc dl` hudumisha faili za SVG na njia zinazolingana. `webc pub` hujumuisha michoro inayotumika na kijenzi kimoja tu ndani ya mitindo ya kijenzi hicho. Ikiwa vijenzi kadhaa vinarejelea mchoro uleule, huzalisha `svg/<hash>.js` ya pamoja ambayo vijenzi husika huvuma.
- Tovuti mtandaoni kwa sasa hujumuisha SVG zisizozidi 4 KiB; michoro mikubwa zaidi hutolewa kama faili tofauti. Michoro inayojumuishwa tena hutumiwa kupitia vigezo vya CSS. App nje ya mtandao hupaka michoro ndani ya `app.js`.
