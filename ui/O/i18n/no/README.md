# Undertittel for seksjon med blå ring

En lettvektskapitteltittel med en hul blå ringmerking i `#0071e3`, som støtter montering av ekstra kontrollsporer på høyre side.

## Viktige punkter ved tilkobling

Bare å sende `O(dom, title)` gir en sektionsoverskrift. Når du trenger handlingsknapper på høyre side, leverer du `rightRender(extra)` og returnerer hendelsesfrakoblingsfunksjonen som returverdi slik at overskriftskomponenten kan rydde den opp. `setTitle(text)` bevarer innholdet på høyre side når overskriften oppdateres.

## Brukseksempel

```js
const [setTitle, unmount] = O(section_el, 'Komponentdokumentasjon')
```

## Parametere og returverdier

- `dom`: Vertsnoden for montering
- `title`: Titteltekst
- `rightRender(extra)`: Valgfri renderfunksjon for høyrespor, kan returnere en oppryddingsfunksjon
- Returnerer `[setTitle, unmount]`: Funksjon for tittelopdatering og oppryddingsfunksjon ved avmontering
