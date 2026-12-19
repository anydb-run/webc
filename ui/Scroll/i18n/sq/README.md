# Kontejner i lehtë i shiritit virtual të rrëshqitjes (shtresëzuar)

Fshih shiritat natyreshmë të rrëshqitjes dhe vizat sllajdere pezullues me tërheqje në boshtet horizontal dhe vertikal.

## Pika kryesore për integrimin

Fillini elementit pritës një lartësi ose gjerësi të lëvizshme për rrëshqitje, pastaj lidh përmbajtjen e brendshme me `inner`-in e kthyer. Pas futjes ose fshirjes asinkrone të përmbajtjes, ose kur ajo kalon nga gjendja e fshehur në e dukshme, thirr `sync()` për të përditësuar shiritin e rrëshqitjes. Gjatë shkarkimit, hiq fillimisht përmbajtjen e brendshme dhe pastaj thirr `unmount()`.

## Shembull përdorimi

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrat dhe vlerat e kthyera

- `dom`: nylli pritës jashtëm me lartësi ose gjerësi të fiksuar
- `axis`: drejtimi i rrjedhjes, `'v'` (vertikale) ose `'h'` (orizontale)
- `cls` është emri i klasës shtesë të stilit. Për listat vertikale me lartësi të ndryshueshme, si kutitë rëzës, mund të përdoret `Scroll(container, 'v', 'Fit')`, duke vendosur `max-height` në nyjën rrënjë të komponentit të rrëshqitjes `.Scroll.V.Fit`. Kur përmbajtja është e pakët, lartësia tkurret sipas saj; kur e tejkalon kufirin e sipërm, rezervohet automatikisht hapësirë për shiritin e rrëshqitjes.
- Kthen `[inner, sync, unmount]`: kontejneri i përmbajtjes, funksioni për rillogaritjen e përmasave dhe funksioni për shkatërrimin
- Kur duhet të monitorohen rrëshqitja, pozicionimi ose rivendosja, përdor eksportin e emërtuar `scrollView(inner)` për të marrë nyjën reale të rrëshqitjes.
