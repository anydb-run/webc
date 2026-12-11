# Animácia načítavania v čistom CSS

Ľahký komponent kruhovej animácie načítavania implementovaný výhradne pomocou štýlov na základe dizajnových tokenov `Lg`, predvolene používa zdržanlivú neutrálnu škálu odtieňov sivej (možno ju prepísať pomocou `--c-load`), automaticky sa prispôsobuje nastaveniam zníženého pohybu a neexportuje žiadny JS runtime.

## Príklad použitia

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Popis tried štýlov

- `.Load`: predvolený kruhový indikátor načítavania s rozmermi `24x24px`
- `.Load.Sm`: kompaktný indikátor s rozmermi `16x16px` na použitie v riadku alebo v tlačidle
- `.Load.Big`: výrazný indikátor načítavania s rozmermi `36x36px`
- `.LoadBox`: centrovaný kontajner na rezervovanie miesta (predvolená minimálna výška `120px`), často používaný ako zástupný prvok pred vložením asynchrónneho obsahu
