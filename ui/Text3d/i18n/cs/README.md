# Vícejazyčný trojrozměrný text

Text a obrysy znaků se vykreslují synchronně. Nejprve se na podkladový náčrt nanese diagonální šrafování, poté se zvednou kratší výplňová tělíska a vyšší horní dutý skelet a následně se zdola nahoru vstříkne plná barva. Při uzavření se podkladový náčrt vybledne, diagonální šrafování se objeví pouze uvnitř tahů podkladového náčrtu a mezery uvnitř znaků zůstávají průhledné. Zajištění fontů, souvisle psaného textu a zalámaní řádků je v kompetenci prohlížeče; u víceřádkového textu je výška zdvihu omezena skutečnou horní hranou znaků.

Vedle [prostorového znaku](../../../Word3d/i18n/zh/README.md) stačí položit soubor `.Brief` obsahující pouze text. Při samostatném použití host dodá zařízení, [parametry znaku](../../../wgpu/draft/letter.js) a smyčku snímků.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Před inicializací zapište do `pose` tři barvy gradientu znaku a barvu bočních stěn. Každý snímek aktualizujte parametry a vyvolejte `draw(progress, force)`; progres kreslení nabývá hodnot od 0 do 1. Změny velikosti, fontu nebo překladu probudí hosta k novému formátování.
- Po odeslání plátna toto převzme původní uzly textu, druhou vrstvu textu není třeba naskládat. Je-li host neviditelný nebo pokud se omezují dynamické efekty, vyvolejte `hide()`; při odinstalaci vyvolejte `dispose()`. Prázdný text, obsah s více uzly i prostředí, kde nelze vytvořit plátno, ponechávají původní formátování.
- [Tahi čínských znaků](../../js/han.js) určuje pouze pořadí objevování. Každý pár šestnáckových číslic postupně udává horizontální a vertikální souřadnici; mezerník označuje zdvihnutí pera. Znaky bez nastavených tahů se rozvíjejí podél glyfu v pořadí čtení; ligatury a kombinované znaky zachovávají formátování celého řádku.
