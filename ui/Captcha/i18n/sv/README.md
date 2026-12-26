# Nebulösflyg-CAPTCHA

Se på den orangea dynamiska legenden på det vita kortet, dra stridsflygplanet nedanför för att sikta på den flygande tårn med samma mönster och håll in för att skjuta. Att träffa samma tårn i 300 ms avskriver en rästreck. Vid släpp, bortrörelse eller målbyte studsar den ej fullt avskrivna delen av hälsolåkan tillbaka. Vid andra avskrivning byter tårnen slumpmässigt plats med en av de fyra övriga tårnarna. Följ den upplysta kanten för att siktas om på originalmönstret, avskriv fyra rästreck för att förstöra den. Varje runda är 25 sekunder. Tidsräknaren byter från grön till gul, de sista 5 sekunderna blir den röd och pulserar mjukt. Felaktigt förstört mål, misslyckad verifiering eller tidsutgång – då visas "Verifiering misslyckades" på det vita kortet. Klicka på "Klicka här för en ny omgång" för att hämta en ny uppgift.

- På pekskärm stödjs samtidig sikte och skjut med två fingrar. På skrivbordet drar du stridsflygplanet med musen och håller in F eller skjutknappen för att skjuta.
- Hämtning av uppgift, avkodning av legend eller väntetid vid inlämning som överstiger 8 s avbryter den aktuella åtgärden. Klicka på Försök igen för att hämta en ny uppgift. Inlämnade åtgärder skickas inte automatiskt igen.
- Utan fokus upphåller insamling och ritning. När fönstret väntar på aktivering visas en startknapp; efter återfokusering fortsätter det automatiskt. Tidsräknaren fortskör, och om tidsgränsen redan har passerats stannar sidan på försöksatsidan vid återkomst.
- Den orangea pilen pekar på den tvådimensionella SVG-legenden. Det tredimensionella partikelmönstret inuti tårnen börjar från en slumpmässig vinkel, roterar en helt varv kring den vertikala axeln och visas i loop. Spelet renderas via [Captcha3d](../Captcha3d); vid språkbyte bevaras aktuell uppgift, sikteposition och framsteg.

## Integration

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` returnerar `[id, hint, field]`. Fråge-ID:t är 16 byte, legenden är en SVG Blob och speldatan är en Uint8Array.
- `submit(id, commands, trace, signal)` returnerar `[PASS]` eller `[RETRY]`. Misslyckade svar bifogas ingen ny uppgift. Nätverksfel släpps direkt.
- `commands` innehåller en byte var 50:e millisekund. Spåret är `[indatyp, varaktighet i ms, sampelpunkter]`, där varje punkt innehåller millisekunder sedan inlämning, relativa x- och y-koordinater i förhållande till ytan samt en brytpunktmarkör. Sidans pekare registreras endast under den aktuella frågans aktivitetstid, med högst 63 punkter. Om inga rörelsehändelser tas emot är punktlistan tom.
- Anropa `unmount()` för att rensa lyssnare, animationer, legendadresser och ofärdiga förfrågningar. Stängning av popup-fönstret returnerar false; vid godkännande returneras true.

Den lokala demonstrationen anropar Wasm i en Worker och är lämplig för att utforska interaktionen. Vid validering på servern ska [Captcha.api](../Captcha.api) användas.
