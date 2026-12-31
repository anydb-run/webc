# Mfumo Ulisawazishwa wa Vitufe vya Kioo cha Kimiminika

Kwa kutegemea alama za muundo `Lg`, hutoa vipimo vilivyo sawa kwa vitufe vya kawaida, vitufe vya hatua kuu, vitufe vya onyo, vitufe vya zana vya mviringo na vitufe vya alama ndani ya mstari.

## Mambo muhimu ya kuunganisha

Ingiza `./ui/Btn/_.js` katika sehemu ya kuingia ya kijenzi. Matukio ya kitufe hutungwa na upande unaouita. Wakati ombi linapotumwa, weka `button.disabled = true`; baada ya kukamilika, rudisha hali kulingana na hali ya biashara. Ikiwa hesabu ya kurudi ya msimbo wa uthibitisho bado inafanya kazi, kitufe kipaswi kubaki kimezuiwa. Vitufe vya ikoni vinahitaji lebo inayoeleweka.

## Mifano ya Matumizi

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Maelezo ya Madarasa ya Mtindo

- `.Btn`: Kitufe cha kawaida cha kioo cha pilisi, kinachounga mkono marekebisho ya `.Main` (bluu kuu), `.Err` (nyekundu ya onyo) na `.Pill` (pilisi ya kioo cha kimiminika yenye pembe za mviringo)
- `.Btn.Add` huonyesha ishara ya + mbele ya maandishi, huku rangi yake ikibadilika kulingana na rangi ya maandishi; hubaki kuonekana wakati wa kupaza na kubonyeza. Inaweza kuunganishwa na `.Main` na `.LgBtn`.
- `.Btn.Multiline`: maandishi marefu hubadilika mstari yenyewe, kitufe kiongeze urefu kulingana na maudhui; linafaa kwa vitendo vya upandani kwenye skrini nyembamba.
- `.BtnC`: Kitufe cha zana kinachoelea cha mviringo cha `44x44px`, kinachounga mkono `.Sm` (kitufe kidogo cha mviringo cha `28x28px`), kinachojumuisha nafasi ya alama ya `.Ico`
- `.BtnP`：Inashiriki seti ileile ya msingi wa kapsuli ya kioo na `.BtnC` kwa vitufe vya maneno vya aina ya pilu (urefu wa `44px`, upana unaozidi kurekebisha kulingana na maudhui), `.A` inawakilisha kipengele kilichochaguliwa kwa sasa (kivuli kilichoingia ndani)
- `.BtnIco`: Kitufe cha alama ndani ya mstari cha `32x32px` (kinachozuiwa kubanwa kiotomatiki)
