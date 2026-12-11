# Čistě CSS animace načítání

Lehká komponenta kruhové animace načítání založená na designových tokenech `Lg`. Ve výchozím nastavení používá decentní neutrální šedé odstíny (lze přepsat pomocí `--c-load`), automaticky se přizpůsobuje nastavení snížení pohybu a nevyžaduje žádný běhový kód JS.

## Příklady použití

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Popis stylových tříd

- `.Load`: výchozí kruhový indikátor načítání o velikosti `24x24px`
- `.Load.Sm`: kompaktní indikátor o velikosti `16x16px` vhodný pro inline použití nebo tlačítka
- `.Load.Big`: výrazný indikátor načítání o velikosti `36x36px`
- `.LoadBox`: kontejner pro zástupné místo zarovnaný na střed (výchozí minimální výška `120px`), často používaný jako zástupné místo před načtením asynchronního obsahu
