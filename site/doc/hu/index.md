# WebC

Minimalista funkcionális webkomponensek, futásidejű költségmentes, fordítási idejű többnyelvűség, valamint statikus HTML + dinamikus szigetalapú webhelycsoport-motor.

## Alapvető tervezés

- Futásidejű keretrendszerfüggetlenség: a komponensek kizárólag tiszta függvényeket exportálnak `(dom, ...args) => unmount` formában, és finom szemcséjű `$` primitívekkel közvetlenül vezérlik a natív DOM-ot
- Fordítási idejű `$i18n` makró: a build során a többnyelvű szövegeket közvetlenül numerikus helyettesítőjelölőkké és minimális lezárási többletköltséggel rendelkező, igény szerinti nyelvi csomagokra bontja
- Függőségmentes terjesztési lánc: a `webc dl` és a `webc pub` olyan komponensforráskódokat állít elő, amelyekhez nincs szükség npm-telepítésre, és közvetlenül böngészőbeli ESM-URL-ként importálhatók vagy helyileg másolhatók
- Statikus elsőbbség, dinamikus szigetek (SSG + Islands): a központi dokumentáció, a navigáció, a komponenskatalógus és a képletek MathML-formátuma a build során közvetlenül teljes, szemantikus HTML-ként kerül kimenetelésre; a keresés, a nyelvcsere, a kód másolása és a komponensszandboxok könnyű szigetekkel fokozatosan bővíthetők

> [!TIP]
> A terminálban futtassa a `bun dev` parancsot, és valós időben tekintheti meg az oldalt a `http://127.0.0.1:3000` címen; támogatja a `.md`, a `.pug` és az `.nt` fájlok forró frissítését.

## Gyors kezdés

```sh
bun dev
bun site --ext .html --preview
```
