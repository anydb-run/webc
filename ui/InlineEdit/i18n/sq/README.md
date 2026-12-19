# Redaktimi në vend i një rreshti teksti

I përshtatshëm për tekste të shkurtra si emra përdoruesi, nofka etj. Klikoni lapsin ose dyfishoni vlerën aktuale; kutia e hyrjes do të zëvendësojë rreshtin për shfaqje dhe do të përzgjedhë tekstin origjinal. Për të ruajtur, shtypni Enter ose klikoni shenjën e kontrollit; për të anuluar, shtypni Esc ose klikoni shenjën e kryqëzimit. Kur humbet fokusin, skica ruhet.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('emri i përdoruesit', 'Ky emër përdoruesi tashmë është zënë')
```

- `rename(value)` merr tekstin pa hapësirat në fillim dhe në fund. Pas ruajtjes së suksesshme kthen `1`, kur refuzohet kthen `0`, ndërsa gabimet e rrjetit e hedhin direkt përjashtimin. Mbështet kthimin asinkron.
- Përmbajtja bosh nuk mund të dërgohet. Kur përmbajtja nuk ndryshon, fusha mbyllet menjëherë. Në rast dështimi të ruajtjes, hyrja ruhet dhe mund të provohet përsëri pas korrigjimit. `onSaved(value)` opsionale thirret vetëm kur ndryshimi realizohet me sukses.
- Parametri i fundit është `autocomplete`-i i kutisë origjinale të hyrjes; vlera e parcaktuar është `off`.
- `init(title, invalid?)` përditëson etiketën dhe mesazhin e refuzimit. Mund të thirret përsëri gjatë ndërrimit të gjuhës, ndërsa hyrja aktuale mbetet e pandryshuar.
- Butonat e jashtëm mund të thërrasin `start()` për të filluar redaktimin. Kur largoheni nga faqja, thirrni `unmount()`.

Kur dërgohen njëkohësisht disa kuti hyrjeje, mund të përdorni `editForm` të [EditRow](https://webc.site/zh/ui/EditRow) për të vendosur formularin në një faqe të veçantë.
