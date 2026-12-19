# NavMenu Responsivt toppmeny för navigering

På skrivbordet visas oberoende glasformade kapslar med navigeringslänkar horisontellt (återanvänder `Btn`-komponentens `.BtnP`, med samma höjd och utseende som `.BtnC` till höger; den aktuella posten markeras med en inåtgående skugga via `.A`). Vid en skärmbredd `<= 700px` fälls de automatiskt ihop till en rund menyknapp. Vid första klicket laddas sidomenyn `ui/Side` vid behov, och lösningen stöder även progressivt hydraterade, statiskt renderade HTML-listor med `<a>`-länkar.

## Integrationspunkter

Anropa `NavMenu(dom, pop_dom?, onPick?)` för att montera komponenten; den returnerar `[init, setActive, unmount]`. Använd `init(items, active?)` för att samtidigt ställa in länkarna och den aktuella sidan. Varje post behöver endast innehålla `[label, href]`. Den aktuella sidan kan anges som en länkadress eller som ett index från 0; om den utelämnas används föregående val. För att enbart byta aktuell sida, använd `setActive(key)`.

Navigeringen på skrivbordet och mobilmenyn delar den valfria `onPick(href, index, label)`-händelsen, som inte behöver returnera något. Om en callback anges hanterar applikationen själva sidbyte. För statisk navigering anropas `navMenuHydrate` för att binda till befintliga länkar; vid avmontering anropas den returnerade städningsfunktionen.

## Användning

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klientrendering
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Hemsida', '/zh/'],
  ['Dokumentation', '/zh/doc/dev'],
  ['Komponenter', '/zh/ui/']
], '/zh/')

// SSG statisk HTML med progressiv hydrering (behåller SEO-optimerade <a>-taggar direkt i utdatan)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Funktioner

- Desktopens `.NavList > .NavLink.BtnP` och mobildrägskåpets `.NavDrawer > .NavLink` delar samma tillstånd
- Desktoplänkar får sin styling helt från `.BtnP`, utan extra yttre ram, vänsterkant linjerad med sidoinnehållet `.PageW`, ingen negativ utomrums kompensation krävs
- Stöder både förrenderad SSG-utdata och klientrendering via webben

## Parametrar och export

- Standardexporten är `NavMenu(dom, pop_dom = null, onPick = null)`, som returnerar `[init, setActive, unmount]`. `pop_dom` är behållaren där mobilmenyn monteras; om den utelämnas används menyens rot-element.
- `init(items, active = föregående val)` ställer in länklistan och den aktuella posten. Varje post är `[label, href]`, och `active` kan vara en länkadress eller ett index från 0.
- `setActive(indexOrHref)` uppdaterar den aktuella posten och döljer mobilmenyn. `onPick(href, index, label)` utlöses vid klick på skrivbordet eller i mobilmenyn; den aktuella posten har då redan uppdaterats och den ursprungliga sidövergången har blockerats.
- Namngiven export `navMenuHydrate(root, pop_dom = $root(), onPick = null)` tar över en förrenderad `.NavMenu`. `pop_dom` är som standard sidans rot-element, och funktionen returnerar en avmonteringsfunktion. Om knappar eller listor saknas returneras en tom operationsfunktion.
