# Nyanzo ya Kioo cha Mayajivu na Alama za Muundo

Kutoa alama za mabadiliko ya CSS za `:root` zinazounganisha tovuti nzima kwa utendakazi na usanifu, pamoja na darasa `.Lg` la uso wa kioo chenye umiminikano, ikiruhusu mwenyeji kubadilisha mada na upana wa ukurasa kwa kubadilisha alama moja kwa moja.

## Mifano ya Matumizi

```js
const panel = $div('Lg')
```

## Vigezo na Mirai Ndani

- Alama za rangi: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Ubadilishaji wa rangi wa uso na muundo wa kichwa: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Alama za usanifu na mpangilio: `--w-max` (upana wa juu kabisa wa chombo, chaguo-msingi `1360px`), `--inset-x` (sahihisho wa nafasi ya ndani ya macho ya kapsuli/mstari wa pembeni `21px`), `--pad-x` (kwa kompyuta `24px` / kwa simu `16px`), `--sp-sec` (nafasi ya juu ya kichwa cha sura `16px` / kwa simu `14px`), `--nav-top` (hamisho la juu la mstari wa pembeni unaoziba `68px`, hujibadilisha kiotomatiki kuwa `16px` katika hali ya kufungwa ya `:root.NavHide`)
- Ari ya Mirai `.Lg`: nyuma ya kioo cha kumebuka nusu-wazi, mpaka mwepesi na mwanga wa ndani wa juu
