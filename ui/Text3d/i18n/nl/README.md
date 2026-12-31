# Meertalige 3D-tekst

De vertaalde tekst en de typografische markeringen worden gelijktijdig omlijnd. Eerst wordt de onderlaag met schuine hatching gevuld, daarna worden de lagere shims en de hogere bovenliggende holle structuur omhoog getrokken, waarna van onder naar boven een solide vulkleur wordt ingespoten. Bij het samenvoegen vervaagt de onderlaag; de hatching verschijnt uitsluitend binnen de streken van de onderlaag, en de letterhollen blijven transparant. De browser is verantwoordelijk voor lettertypes, ligaturen en regelafbreking. Bij meervoudige tekstregels wordt de verheffingshoogte beperkt door de feitelijke bovenrand van de lettervormen.

Plaats naast het [3D-woordmerk](../../../Word3d/i18n/zh/README.md) gewoon een `.Brief` met alleen tekst. Bij losstandig gebruik zorgt de host voor het apparaat, de [woordmerkparameters](../../../wgpu/draft/letter.js) en de framecyclus.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Schrijf vóór initialisatie de drie gradatiekleuren van het lettervlak en de zijwandkleur in `pose`. Bij elke frame worden de parameters bijgewerkt en `draw(progress, force)` aangeroepen; de schrijfvoortgang loopt van 0 tot 1. Wijzigingen in formaat, lettertype en vertaling activeren de host om opnieuw te formatteren.
- Nadat het canvas is verzonden, neemt het de oorspronkelijke tekstknop over; een tweede tekstlaag is niet nodig. Roep `hide()` aan wanneer de host onzichtbaar is of dynamische effecten verminderd moeten worden, en `dispose()` bij het demonteren. Lege teksten, inhoud met meerdere knopen en omgevingen waarin geen canvas kan worden aangemaakt, behouden de oorspronkelijke opmaak.
- [Chinese haaks](../../js/han.js) sturen alleen de volgorde van verschijnen. Elk paar hexadecimale cijfers geeft achtereenvolgens de horizontale en verticale coördinaat aan; een spatie betekent opheffen van de pen. Ongeconfigureerde tekens worden in leesvolgorde langs de glif ontwikkeld; verbindingen en combinatekens behouden de regelopmaak.
