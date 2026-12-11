# Bazaj materialoj kaj dezajnaj ŝlosiloj por likva vitro

Providu tutrete unuformajn `:root` CSS-vidajn kaj aranĝajn variablajn ŝlosilojn, kiel ankaŭ la duontravideblan likvoglasan surfacan klason `.Lg`, permesante al la gastiganto superverki variablojn por unuklaka adaptado de la temo kaj paĝa larĝo.

## Ekzemploj de uzo

```js
const panel = $div('Lg')
```

## Enkonstruitaj variabloj kaj stiloj

- Koloraj ŝlosiloj: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Surfaca gradiento kaj titola texturo: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Aranĝaj kaj ritmaj ŝlosiloj: `--w-max` (maksimuma larĝo de la tuta ujo, defaŭlte `1360px`), `--inset-x` (optika interna marĝena kompenso por kapsuloj/flankpaneloj, `21px`), `--pad-x` (surdeke `24px` / surmoveble `16px`), `--sp-sec` (supra blanka spaco antaŭ ĉapitrotitoloj, `16px` / surmoveble `14px`), `--nav-top` (supra transloko de la fiksita flankpanelo, `68px`; en la faldita stato de `:root.NavHide` ĝi aŭtomate ŝanĝiĝas al `16px`)
- Stila klaso `.Lg`: duontravidebla matvitra fono, maldika rando kaj supra interna brilo
