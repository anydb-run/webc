# Animacion ngarkimi vetëm me CSS

Mjafton të importoni veçmas `Load` për të shfaqur animacionin e ngarkimit me unazë. Nëse faqja ka importuar tashmë `Lg`, do të përdoret skema e saj e ngjyrave dhe sfondi xhami; gjithashtu mund të përdorni `--c-load` për të vendosur ngjyrën e unazës. Komponenti përshtatet automatikisht me cilësimet e sistemit që pakësojnë efektet dinamike dhe eksportohet pa nevojë për JS në kohën e ekzekutimit.

## Pika kryesore të integrimit

Vendoseni nyjën `Load` në zonën ku pritet përgjigjja; kur të fillojë kërkesa, caktoni `aria-busy` kontejnerit, ndërsa pas përfundimit hiqni treguesin dhe rivendosni këtë gjendje. Brenda butonit përdorni `Load Sm` dhe caktoni njëkohësisht atributin vendor `disabled`; pala që thërret do të kontrollojë se kur të rivendoset.

## Shembuj përdorimi

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Shpjegim i klasave të stileve

- `.Load`: tregues ngarkimi në formë unaze me përmasa parazgjedhëse `24x24px`
- `.Load.Sm`: tregues kompakt me përmasa `16x16px`, i përshtatshëm për brenda rreshtit ose për butona
- `.Load.Big`: tregues ngarkimi i dukshëm me përmasa `36x36px`
- `.LoadBox` e shfaq animacionin e ngarkimit në qendër të zonës së përmbajtjes; lartësia minimale parazgjedhuse është `120px`.
- `.LoadBox.LoadFloat` e shfaq animacionin e ngarkimit në mes të dritares së shikimit; është e përshtatshme për fazën kur kodi i dritares pop-up nuk është shkarkuar ende dhe në faqe nuk ekziston ende një kontejner për të. Nuk i bllokon klikimet.
