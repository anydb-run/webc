# Nyanzo ya Kioo cha Mayajivu na Alama za Muundo

Kutoa alama za mabadiliko ya CSS za `:root` zinazounganisha tovuti nzima kwa utendakazi na usanifu, pamoja na darasa `.Lg` la uso wa kioo chenye umiminikano, ikiruhusu mwenyeji kubadilisha mada na upana wa ukurasa kwa kubadilisha alama moja kwa moja.

## Vitu Muhimu vya Muunganisho

Katika kiingio cha vipengee vinavyotumia nyenzo ya kioo, ingiza `./ui/Lg/_.js`. Ongeza darasa `Lg` moja kwa moja kwenye chombo, au rejelea vigeu vifuatayo katika mitindo ya kipengee. Uboreshaji wa mada unapaswa kuwekwa kwenye chombo husika; hakuna haja ya kujisajili callback za JavaScript.

## Mifano ya Matumizi

```js
const panel = $div('Lg')
```

## Ikoni za Jumla

Tumia `mask-image` kurejelea `--ico-chevron` (mshale wenye mguza), `--ico-check` (alama ya kukubali) au `--ico-clear` (duara la kufuta), ukitumia `currentColor` kufuata rangi ya maandishi. Mshale wenye mguza kwa sifa za asili huelekea kulia. Kweka `scale var(--ico-forward-x) 1` kuonyesha kwenda mbele, na `scale var(--ico-back-x) 1` kuonyesha kurudi. Mwelekeo hufuata chombo cha karibu zaidi chenye `dir="rtl"` au `dir="ltr"`.

## Vigezo na Mirai Ndani

- Alama za rangi: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Mabadiliko ya rangi ya uso na muundo wa kichwa: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, pamoja na mabadiliko ya rangi yanayotumika tena yaliyofafanuliwa kwa pamoja `--bg-ctl` (uso wa kioo wa vitufe/vichaguzi), `--bg-err` (nyekundu ya onyo), `--bg-hint` (uvuguvugu hafifu wa rangi ya mada), `--bg-lift`/`--bg-lift-hot` (uso mwepesi uliokunjuliwa na hali ya kupeperusha), `--bg-code` (msingi wa msimbo); vipengele vinarejelea moja kwa moja kwa kutumia `var(--bg-*)`, bila kuandika tena mabadiliko ya rangi ya msingi kila mara
- Alama za mpangilio na mtindo: `--w-max` (upana wa juu kabisa wa chombo cha jumla, chaguo-msingi `1360px`), `--pad-x` (`24px` kwenye kompyuta / `16px` kwenye vifaa vya mkononi), `--sp-sec` (nafasi ya juu ya kichwa cha sura `16px` / `14px` kwenye vifaa vya mkononi), `--nav-top` (hamisho la juu la upau wa pembeni uliofungamana `68px`; katika hali ya kufichua `:root.NavHide` hubadilika kiotomatiki kuwa `16px`)
- `.Lg` hutoa mandharinyuma ya kioo kisayobora, ukingo mwembamba na mwanga wa juu.
- `.LgPanel` hutoa ukingo, kivuli na mipaka ya ukubwa wa dirisha kwa orodha inayoshuka. `.LgOption` hutumia Flex kugawa jina la chaguo na maandishi ya msaada katika safu tofauti.
- `.LgEllipsis` huonyesha maandishi ya mstari mmoja yaliyozidi upana unaopatikana kwa alama za kupunguza. Ikiwa iwekwa ndani ya chombo cha Flex kilichofungamana, weka `min-width: 0` kwenye kitu cha baba kinachohitaji kupunguzwa.
