# Animație de încărcare pur CSS

Doar introducerea `Load` este suficientă pentru a afișa animația de încărcare circulară. Dacă pagina a introdus deja `Lg`, se vor păstra schema cromatică și fundalul de sticlă ale acestuia; de asemenea, culoarea inelului se poate seta cu `--c-load`. Componenta se adaptează automat la setările de sistem pentru reducerea efectelor dinamice și se exportă fără runtime JS.

## Puncte cheie de integrare

Plasați nodul `Load` în zona care așteaptă. La începerea solicitării, setați `aria-busy` pe container; la finalizare, eliminați indicatorul și revocați această stare. În interiorul butonului, folosiți `Load Sm` și setați simultan atributul nativ `disabled`; momentul revocării este controlat de apelant.

## Exemplu de utilizare

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Descrierea claselor de stil

- `.Load`: indicator circular de încărcare implicit, de `24x24px`
- `.Load.Sm`: indicator compact, de `16x16px`, pentru afișare inline sau în butoane
- `.Load.Big`: indicator de încărcare proeminent, de `36x36px`
- `.LoadBox` afișează animația de încărcare centrată în zona de conținut, cu o înălțime minimă implicită de `120px`.
- `.LoadBox.LoadFloat` afișează animația de încărcare în centrul ferestrei de vizualizare, fiind potrivită pentru etapa în care codul ferestrei modale nu a fost încă descărcat complet și nu există încă un container pentru modal în pagină. Nu blochează clicurile.
