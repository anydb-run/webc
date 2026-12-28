# Responsieve hero-opmaak van de homepage

Op brede schermen staan titel, inleiding en actieknoppen links; het logo staat rechts. Op smalle schermen staan logo en titel naast elkaar gecentreerd, de inleiding en de knoppen elk op een eigen regel. Bij het wisselen van layout worden bestaande knooppunten en animatievoortgang behouden.

## Integratievoorbeeld

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Nieuw ontwikkelparadigma voor kunstmatige intelligentie</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Alle componenten</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Documentatie</a>
      </div>
    </div>
  </div>
</section>
```

## Gebruiksaanwijzingen

- Het component levert alleen styling; er hoeft geen montagefunctie aangeroepen te worden. Het logo kan een afbeelding zijn of een container met een canvas. Interactie en opruiving zijn de verantwoordelijkheid van de gebruiker.
- De inleiding en het actiegedeelte zijn beide optioneel. Op smalle schermen hebben twee knoppen dezelfde breedte; één knop vult het actiegedeelte volledig. Lange tekst mag over meerdere regels lopen.
- Stel op het root-element `--hero-title` en `--hero-title-sm` in om de titelgrootte voor brede en smalle schermen aan te passen. De primaire knop volgt `--bg-main`.

## Het merkwordmerk gebruiken

Voeg `Branded` toe aan de hoofdknoop, gebruik `<h1><span>品牌名</span></h1>` om de titeltekst te behouden en stel `--hero-aspect` in op de breedte-hoogteverhouding van de wordmark. De SVG-broncode van de wordmark wordt via JS-`?raw` geïmporteerd en doorgegeven aan [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` wordt niet meer gebruikt. Op smalle schermen: trek de spatie af van de totale breedte en deel door de breedte-hoogteverhouding van de wordmark plus één om de gezamenlijke hoogte van icoon en wordmark te berekenen. Als het icoon gelijke transparante randen heeft aan alle vier zijden, geef dan de verhouding van de rand aan één zijde op via `--hero-inset`. Op brede schermen worden de iconen uitgelijnd op de hoogte van de linkerkolom; bij onvoldoende ruimte wordt de grootte begrensd. In de printweergave en de geforceerde kleurmodes wordt de oorspronkelijke titel weergegeven.

`--hero-wide` en `--hero-narrow` beheren respectievelijk de maximale breedte van het tekstgedeelte op brede schermen (in het Chinees) en de volledige contentgroep op smalle schermen. De omschrijving gebruikt `--hero-ink` en `--hero-edge` voor de kleur van de lettering en de onderkant. De template levert op de rootknop `--hero-chars` als startwaarde voor het eerste scherm, gebaseerd op de lengte van de actuele vertaling; bij activering van `heroView` wordt de puur scriptcomponant [textFit](../../../textFit/i18n/zh/README.md) gelijktijdig gemonteerd, die via offscreen-canvasmetingen en dynamische programmatie automatisch de optimaal passende `--hero-size` per taal berekent. Chinese volstrijks letters: minimaal 16 pixel, smalle schermen maximaal 22 pixel, brede schermen maximaal 26 pixel; korte teksten worden rechtgezet via letterafstand.

Wanneer de tekst mee moet bewegen met het icoon, gebruik dan de titelstructuur van de [3D-wordmark](../../../Word3d/i18n/zh/README.md). De statische fallbackafbeelding wordt door [Stage3d](../../../Stage3d/i18n/zh/README.md) via JS doorgegeven en bij gebruik gemonteerd. [3D-tekst](../../../Text3d/i18n/zh/README.md) volgt de leesvolgorde bij het omlijnen en krijgt gelijktijdig met de wordmark kleur. Wanneer de dynamische effecten zijn uitgeschakeld, wordt de oorspronkelijke weergave getoond.
