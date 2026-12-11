# Tiszta CSS-alapú betöltési animáció

Az `Lg` dizájntokenek alapján megvalósított, kizárólag stílusokkal készített, könnyű gyűrű alakú betöltési animációs komponens. Alapértelmezés szerint visszafogott, semleges szürkeárnyalatokat használ (a `--c-load` változóval felülírható), automatikusan alkalmazkodik a csökkentett mozgású animációk beállításaihoz, és nem tartalmaz JS futtatási idejű kivitelt.

## Használati példa

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Stílusosztályok leírása

- `.Load`：alapértelmezés szerint `24x24px` méretű gyűrű alakú betöltésjelző
- `.Load.Sm`：kompakt, `16x16px` méretű, soron belüli vagy gombméretű betöltésjelző
- `.Load.Big`：`36x36px` méretű, jól látható betöltésjelző
- `.LoadBox`：középre igazított helyőrző-konténer (alapértelmezés szerint legalább `120px` minimális magassággal), amelyet gyakran használnak az aszinkron tartalom csatolása előtti helyfoglalásra
