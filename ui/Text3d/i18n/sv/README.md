# Flerstavig 3D-text

Text och glyph kontureras synkroniserat. Först hachureras grundskissen med diagonala linjer. De lägre distanselementen och den högre, höljd stommen i övre delen lyfts, varefter massiv färg injekterasifrån undan ovan. Vid stängning bleks grundskissen ut; diagonala linjer förekommer endast inifrån grundskissens drag, och kontrasterna (bokstävernas stängda utrymmen) förblir genomskinliga. Webbläsaren sköter typsnitt, ligaturer och radbrytning. För flerradstexts begränsas lyftens höjd av glyphens faktiska överkant.

Placera en `.Brief` med endast text bredvid [3D-logotypen](../../../Word3d/i18n/zh/README.md). Vid fristående användning tillhandahåller värdapplikationen enhet, [logotypens parametrar](../../../wgpu/draft/letter.js) och ramloop.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Innan initiering: skriv in de tre färgerna i ytgradienten och sidväggens färg i `pose`. Uppdatera parametrar och anropa `draw(progress, force)` för varje bild. Skrivprogressen ligger mellan 0 och 1. Ändringar av storlek, typsnitt eller översättning väcker värdprogrammet för omformatering.
- Efter att canvasset har godkänts övertas den ursprungliga textnoden; ett andra textlager krävs inte. Anropa `hide()` när värdprogrammet är osynligt eller dynamiska effekter minskas, samt `dispose()` vid borttagning. Tomma textsträngar, innehåll med flera noder och miljöer där canvasset inte kan skapas faller tillbaka på den ursprungliga formateringen.
- [Kinesiska streck](../../js/han.js) styr endast synordningen. Varje par hexadecimala siffror anger i sin tur x- och y-koordinater; ett mellanrum anger pennaupphov. Okonfigurerade tecken rullas ut längs glyphen i läslägesordning, medan ligaturer och kombinationstecken behåller sin helradssättning.
