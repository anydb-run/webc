# Einingssystem for knappar i flytande glas

Basert på `Lg`-designvariarane tilbyr systemet standardiserte vanlege knappar, hovudhandlingsknappar, advarselknappar, runde verktøyknappar og ikonknappar på linje.

## Viktige punkt ved integrering

Importer `./ui/Btn/_.js` i inngangen til komponenten. Knaphendelsar blir bundne av kalleren. Når ein førespurnad blir sendt, set ein `button.disabled = true`, og etter at prosessen er fullført, gjenopprettar ein statusen i samsvar med forretningslogikken. Knappen skal forbli deaktivert medan nedtelsjinga for verifikasjonskoden framleis pågår. Ikonknappar må ha ein lesbar merkelapp.

## Brukardøme

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Forklaring av stilklassar

- `.Btn`：Vanleg glas-kapselknapp, støttar modifikatorane `.Main`（hovudblå）, `.Err`（advarselraud） og `.Pill`（avlangt flytande glas-pille）
- `.Btn.Add` viser eit plusteikn framfor teksten, med farge som endrar seg saman med tekstfargen. Plusteiknet er synleg både ved hovudføring og nedtrykking. Kan kombinerast med `.Main` og `.LgBtn`.
- `.Btn.Multiline`: Lang tekst blir automatisk teikna om, og knappen aukar i høgde etter innhaldet. Eigna for parallelle operasjonar på smale skjermar.
- `.BtnC`：`44x44px` rund flytande verktøyknapp, støttar `.Sm`（`28x28px` kompakt rund knapp）, innebygd `.Ico`-ikonplasshaldar
- `.BtnP`：Delar same glas-kapselbase som `.BtnC` – tekstknapp i pilleform（`44px` høg, breidda adaptiv），`.A` markerer gjeldande element（inneskugge）
- `.BtnIco`：`32x32px` ikonknapp på linje（automatisk hindrar klemming）
