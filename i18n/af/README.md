# webc

'n Raamlose funksionele komponentestelsel en bou-toolketting oor Web en Lynx.

Elke komponent stoor bronkode, styl, meertalige inskrywings en voorskou-ingang in 'n onafhanklike gids; die boufase ondersteun uitvoer van inheemse ESM-produkte sonder npm-afhanklikhede, wat direk gelaai en gewysig kan word of via 'n aanlyn-URL met `import` ingevoeg kan word.

Gebaseer op [oxc-parser](https://www.npmjs.com/package/oxc-parser) word op compile-tyd `$i18n`-aanroepe omgeskryf na taalpakkie-toegang deur posisionele indeks, en die koppelvlak-teks word op die plek vernuif by taalwissel sonder om die bladsy te herlaai.

Tydens ontwikkeling word inskrywings op aanvraag per komponent gelaai met ondersteuning vir warm opdatering; onafhanklike publiseerpakkette laai ooreenstemmende tale op aanvraag per komponent; 'n volledige webwerf-bou voeg dan per taal saam na inhoud-hash-lêers, wat opsioneel na objekstoor opgelai kan word of na 'n plaaslike gids geskryf word.

## Ontwikkelingsgids

- [Komponentontwikkelingsproses](./dev.md): vierlaag-hergebruikargitektuur, steierwerkskepping, logikaskryf en aanvaardingsproses
- [Spesifikasies vir style en naatlose ontwerp](./styl.md): `Lg`/`Bg`/`Btn`-basistelsel, voorkoming van klasnaamkonflikte en spesifikasies vir vloeibare glas
- [Gids vir die skryf en ontfouting van demo's](./demo.md): voorskou sonder 'n agterkant, warm opdaterings en kontrolelys vir blaaieraanvaarding
- [Spesifikasies vir meertaligheid tydens kompilering en dokumentasie](./i18n.md): inskrywingsformaat, `$i18n`-makro, reaktiewe vervarsing van dinamiese databronne en vertaling
- [Lynx-gids vir ontfouting oor platforms](./lynx.md): kartering van primitiewe tussen beide platforms, outomatiese CSS-verenigbaarheidsverwerking, SSE-warmherlaaing en voorskou op lessenaar/werklike toestel

## Installesie

Installeer die opdragtelyn-klieglobaal (moet eers [Bun](https://bun.sh/) installeer):

```sh
bun i -g @webc.site/cli
```

Wanneer u met die bronkode van hierdie bewaarplek ontwikkel, kan u nadat die afhanklikhede geïnstalleer is, skripte gebruik om die volgende vinnig uit te voer:

```sh
bun i
bun dev
bun test
```

## Gebruik

Skep 'n komponent, begin die vertoonwebwerf-voorskou, twee-stap bou van onafhanklike komponentpakkette en laai af na die verbruikerprojek:

```sh
# Skep 'n nuwe komponent-geraamte
webc new Alert

# Begin die voorskou van die volledige komponentvertoningswerf (besoek http://127.0.0.1:3000 in die blaaier)
webc dev

# Begin geïsoleerde ontfouting van ’n enkele komponent (besoek http://127.0.0.1:3000 in die blaaier)
webc dev Copy

# Begin die intydse bou- en ontfoutingsvloei vir Web + Lynx op beide platforms
webc dev Copy --lynx

# Open terselfdertyd die Lynxtron-lessenaarvenster en skakel warmherlaaing in
webc dev Copy --desktop

# Bou die selfstandige statiese vertoningswerf en bekyk dit plaaslik
webc site --preview

# Eerste stap: Bou leesbare, sonder npm-afhanklikhede laaibare komponent na dist/dl
webc dl

# Tweede stap: Bou twee-laag pakkette (aanlyn-URL-verwysing en npm-publisering) van dist/dl na dist/pub
webc pub

# Laai komponent en sy afhanklikhede sonder npm van 'n CDN of plaaslike gids af na src/ui (sonder om package.json te verander)
webc add Copy Toast -o src/ui

# Bou volledige webwerf-produksieresse en inhoud-hash-taalpakkies
webc build --target all
```

Kan ook direk in die blaaier of voorpuntkode via 'n aanlyn-URL die tweede-stap bouproduksie invoer:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Lynx-voorskou en -ontfouting

Nadat `webc dev <komponentnaam> --lynx` uitgevoer is, begin die terminaal die Web-ontwikkelingsdiens en die Lynx-bundeldiens gelyktydig:

- `http://127.0.0.1:3000` is die Web-voorskoublad vir dié komponent en kan direk in die blaaier geopen word om style en interaksie te vergelyk.
- `http://127.0.0.1:3001/main.lynx.bundle` is ’n binêre bouproduk spesifiek vir Lynx se inheemse weergawe-enjin. ’n Gewone blaaier laai die lêer direk af wanneer dit besoek word; die Lynx-houer moet dit laai om die voorskou te vertoon:
  - Lynxtron op die lessenaar (ondersteun outomatiese vervarsing via die SSE-kanaal `/_webc_reload`; sien [main.js](../../desktop/lynxtron/main.js) vir die gasheeringang):
    - Installeer eers die afhanklikhede van die lessenaargasheer by eerste gebruik: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Voer daarna `webc dev Copy --desktop` direk uit (of voer `bun dev Copy --desktop` in die bewaarplek uit) om die lessenaarvenster outomaties te open
    - As die `--lynx`-diens reeds loop, kan u dit ook handmatig begin en koppel: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer op ’n selfoon of emulator: open die LAN-adres `http://<LAN-IP>:3001/main.lynx.bundle` wat ook in die terminaal gedruk word (`127.0.0.1` werk nie op ’n fisiese toestel nie), of genereer ’n QR-kode vir die LAN-adres om dit te skandeer en ’n voorskou te bekyk.
- Wanneer vir die `lynx`-teiken gebou word, laai die nutsprogramketting die adapter dinamies volgens die teiken, brei die `inset`-kortvorm outomaties uit na posisionering aan alle vier kante, en verwyder `-webkit-*`-eienskappe, Web-eienskappe vir progressiewe verbetering en `:focus-within` / `::-webkit-*`-selektore wat Lynx nie ondersteun nie, om ’n pakket sonder waarskuwings te lewer. Sien die [Lynx-gids vir ontfouting oor platforms](./lynx.md) vir besonderhede.

## Pakketstruuktuur

- [@webc.site/cli](../../pkg/cli/): opdragreëlinstrument met steierwerkskepping, ontfouting, vertaling, tweestap-bou, geen npm-aflaaie en verpakking van die volledige werf
- [@webc.site/compile](../../pkg/compile/): `$i18n`-samesteller vir abstrakte sintaksisbome, skandeerder van invoerafhanklikhede en samesteller en valideerder van `.nt`-taalpakkette
- [@webc.site/i18n](../../pkg/i18n/): meertalige toestandsbestuur, ’n globale bus oor instansies heen, uitsending oor blaaieroortjies heen en laaiers vir die uitvoertyd op beide platforms
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-inprop wat Web- en [Lynx](https://lynxjs.org/)-boukonfigurasies verenig, met dinamiese adapterlaaing volgens teiken, ’n Lynx-CSS-verenigbaarheidsverwerker en vertoningswerf-middelware
- [@webc.site/web](../../pkg/web/): blaaierknoop-primitiewe gebaseer op `classList`, inheemse `<button>`, `AbortController` en passiewe luistering, asook ’n knipbord en virtuele rolbalk
- [@webc.site/lynx](../../pkg/lynx/): knoop-primitiewe gebaseer op Lynx Element PAPI wat tussen beide platforms belyn (insluitend kartering van toestandklasse op beide platforms) en oorbrugging tussen die hoof- en agtergronddraad

## Komponent-gids

- `ui/<moduulnaam>/`: alle eersterangse modules wat onafhanklik gebruik en afgelaai kan word, lê op dieselfde vlak onder [ui/](../../ui/):
  - Suiwer JS-hulpmiddels (kleinkamelkas-benaming, soos [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/) en [store](../../ui/store/)): bevat slegs `_.js` en `i18n/<taal>/README.md`, sonder `_.styl` en `demo/`; installasiemetodes en dokumentasie kan direk op die vertoningswerf bekyk word
  - Basisstyle (`Lg`, `Bg`, `Btn`): `_.js` voer slegs sy eie `_.styl` en die basisstyle waarvan dit afhanklik is in en hang nie van `@webc.site/web` af nie
  - Interaksie- en uitlegkomponente (grootkamelkas-benaming): bevat `_.js`, `_.styl`, `i18n/<taal>/README.md` en `demo/` en voer die suiwerefunksie-aanhegtingskoppelvlak `(dom, ...args) => unmount` uit
  - `i18n/<taal>/_.nt`: Enkel-laag plat sleutel-waarde inskrywings, ondersteun [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) sjabloon-interpolasie
  - `demo/`: selfstandige voorskou-ingang wat outomaties geïgnoreer word wanneer ’n selfstandige aflaaipakket gebou word; suiwer JS-modules bied geen demo's nie
- `site/`: die samestellingslaag van die komponentvertoningswerf; sien [site/](../../site/). Dit behou slegs roetes, data-ophaaling vir `/ls` en `/doc` en bladsygeraamtes; alle algemene interaksie en toestand word uit `ui/` hergebruik

## Ingeboude komponente

### Basisstyle

- [Bg](../../ui/Bg/): naatlose doekagtergrond met syagtige sagte lig
- [Btn](../../ui/Btn/): eenheidsstelsel vir vloeibare-glasknoppe
- [Lg](../../ui/Lg/): basismateriaal en ontwerptokens vir vloeibare glas

### Interaksiekomponente

- [Back](../../ui/Back/): ronde terugknop van matglas
- [Box](../../ui/Box/): modale opspringvenster (ondersteun ’n masker, sluitknop en sluiting met Esc)
- [Card](../../ui/Card/): naatlose kaarte en lyste van matglas
- [Copy](../../ui/Copy/): ikoonknopkomponent vir kopieëring met een kliek (met borrelwenke en outomatiese terugstelling)
- [I18n](../../ui/I18n/): meertalige oorskakelknop en keuse-opspringvenster met virtuele rol
- [Nav](../../ui/Nav/): deursigtige, swevende navigasiebalk wat aan die bokant vaskleef
- [Pop](../../ui/Pop/): liggewig, glasagtige swevende borrelwenkkomponent
- [Scroll](../../ui/Scroll/): liggewig houer met ’n virtuele oorleg-rolbalk vir beide platforms
- [Search](../../ui/Search/): soekkomponent vir die globale opdragpaneel (ondersteun opdaterings sonder herlaaing by taaloorskakeling)
- [Select](../../ui/Select/): aftrekkeuser van vloeibare glas (ondersteun dinamiese vervarsing van opsies)
- [Tab](../../ui/Tab/): oortjie-oorskakelkomponent (ondersteun naatlose hol hoeke en persistensie)
- [Toast](../../ui/Toast/): gestapelde liggewig boodskapstrook (ondersteun normale en fouttoestande)

### Inhoudsuitleg

- [Code](../../ui/Code/): liggekleurde houer vir kodewer-gawe met kopieëring met een kliek
- [H1](../../ui/H1/): gesentreerde opskrif met metaalgradiënt
- [Md](../../ui/Md/): liggewig, veilige Markdown-weergawekomponent
- [O](../../ui/O/): afdelingsubopskrif met blou ring

### Suiwer JS-hulpmiddels

- [key](../../ui/key/): bepaling van toetsbordinvoertoestand en toeganklikheidsaktivering
- [outTap](../../ui/outTap/): luisteraar vir klieks buite ’n element
- [route](../../ui/route/): liggewig enkelblad-roetering met die History API
- [rx](../../ui/rx/): minimalistiese reaktiewe waardev-houer en afgeleide intekeninge
- [scrollHide](../../ui/scrollHide/): verberg by afrol en wys by oprol
- [store](../../ui/store/): lees en skryf van plaaslik volgehoue sleutel-waarde-pare

## Toetsing en verifikasie

Voer `bun test` in die wortelgids van die bewaarplek uit om die volledige toetsreeks te laat loop, wat die volgende dek:

- `$i18n`-herskrywing tydens kompilering, afhanklikheidskandering en `.nt`-validering
- Koplose komponent-uitvoeromgewing vir Web en Lynx op beide platforms (insluitend taaloorskakeling oor drade heen en volharding van toestandklasse)
- Verpakkingshek met nul waarskuwings vir die Lynx `main.lynx.bundle` van alle `ui/`-komponente
- Tweestap-verspreidingsbou (`dl` -> `pub` -> `add`), CLI-vloei en bou van die selfstandige statiese vertoningswerf

## Vertalingkonfigurasie

Wanneer `webc tran` uitgevoer word of `--tran` in die bouopdrag oorhandig word, word `.nt` inskrywings en dokumentasie deur middel van [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) vertaal.

Voorbeeld van [i18n.nt](../../i18n.nt) in die wortelgids van die bewaarplek:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Wildkarakterpatroon vir die vertaalte gids
- `from`: Bron-taalkode
- `to`: Doel-taalkodelys, as weggelaat vertaal na alle ingeboude doeltale van die gereedskap

Sien die [CLI-dokumentasie](../../pkg/cli/i18n/zh/README.md) vir besonderhede oor die koppelvlakke van elke subpakket en die volledige lys opdragreëelparameters.
