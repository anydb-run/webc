# Mpangilio Inatii wa Uga wa Kwanza wa Mwangala wa Nyumbani

Kwenye skrini panene, jina, maelezo na vifungo vya vitendo vinaandikwa upande wa kushoto, logo iwekwe upande wa kulia. Kwenye skrini nyembamba, logo na jina ziwakwe mstari mmoja katikati, maelezo na kifungo kila moja huchukua mstari. Wakati wa kubadilisha mpangilio, vyanzo vya awali na maendeleo ya uchoraji hufikishwa.

## Mfano wa Kuunganisha

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Mbinu mpya ya maendeleo iliyotengenezwa kwa akili sanifu</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Vipengele vyote</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Nyarika</a>
      </div>
    </div>
  </div>
</section>
```

## Vitu Muhimu vya Matumizi

- Kipengele hutoa muonekano tu, hakuna haja ya kutuma fanksheni ya kuweka. Logo inaweza kuwa picha, au ipande yenye canvas. Mwingiliano na usafishaji ni uwajibika wa mtumiaji.
- Maelezo na eneo la vitundo zote zinaweza kuzuiwa. Kwenye skrini nyembamba, vifungo viwili vina upana sawa, kifungo kimoja hujaza eneo la vitundo. Maneno marefu yanaweza kubadilishwa mstari.
- Weka `--hero-title` na `--hero-title-sm` kwenye kizazi cha msingi ili kurekebisha ukubwa wa herufushi ya jina kwenye skrini panene na nyembamba. Kifungo kuu hufuata `--bg-main`.

## Kutumia Jina la Chapa

Chuja `Branded` kwenye nodi ya mizizi, tumia `<h1><span>jina la chapa</span></h1>` kuhifadhi maandishi ya kichwa, na upange `--hero-aspect` kuwa uwiano wa kipenyo na urefu wa logo ya maandishi. Chanzo cha SVG cha logo ya maandishi kinakamwa kupitia `?raw` ya JS na kupitishwa kwa [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` haikutumizi tena. Skrinini ndogo, toa nafasi ya kurustisha kutoka urefu wa jumla, kisha ugaue kwa uwiano wa kipenyo na urefu wa logo ya maandishi ongezeapo moja, kupata urefu wa pamoja wa ikoni na logo ya maandishi. Ikiwa ikoni ina nafasi tupu sawa pande zote nne, tumia `--hero-inset` kueleza uwiano wa nafasi tupu kwa upande mmoja. Skrinini pana, ikoni hupangwa kwa urefu wa maudhui ya upande wa kushoto, ikitoa kikomo kwa ukubwa ikihataruka nafasi. Muundo wa kuchapisha na hali ya rangi ya kibinafsi honyesha kichwa cha asili.

`--hero-wide` na `--hero-narrow` hudhibiti kwa mtawalia upana wa juu wa eneo la maandishi ya skrini pana za Ki-China na upana wa juu wa maudhui yote kwenye skrini nyembamba. Maelezo mafupi hutumia `--hero-ink` na `--hero-edge` kudhibiti rangi ya uso wa herufi na rangi ya ukingo wa chini. Template inatoa `--hero-chars` kama thamani ya awali ya skrini ya kwanza kulingana na urefu wa tafsiri ya sasa kwenye nodo ya mizizi; inapowezesha `heroView`, komponenti ya script safi [textFit](../../../textFit/i18n/zh/README.md) huunganishwa pamoja, ikiwatumia canvas ya nje ya skrini na upanga wa kawaida ili kukokotoa `--hero-size` inayolingana zaidi na upana kwa lugha kila moja. Herufi za Ki-China zenye upana kamili zina chini pikseli 16, skrini nyembamba zina juu pikseli 22, skrini pana zina juu pikseli 26; maneno mafupi yanalinganishwa kupitia nafasi kati ya herufi.

Ikiwa logo ya maandishi lazima igende pamoja na ikoni, tumia muundo wa kichwa wa [Logo ya Maandishi ya 3D](../../../Word3d/i18n/zh/README.md). Picha ya kimakina ya kutosha inakamwa na [Stage3d](../../../Stage3d/i18n/zh/README.md) kupitia JS na kuunganishwa kama inavyohitajika. [Maelezo ya 3D](../../../Text3d/i18n/zh/README.md) hufungua mstari kwa mpangilio wa kusoma, ikisawazisha rangi na logo ya maandishi kwa pamoja. Ikiwa athari za mwendo zimezimwa, onyesha tafsiri ya asili.
