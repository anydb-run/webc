# Sømløs silkeagtig blødglans-lærredsbaggrund

Stiller en ensartet lysegråhvid silkeagtig blødglans-baggrund og en grundlæggende typografisk nulstilling til rådighed på tværs af hele sitet. Kan genbruges i uafhængige lærredskonti via `.Bg`.

## Integrationspunkter

Importér `import './ui/Bg/_.js'` én gang i applikationens indgangspunkt for at anvende baggrunds- og skrifttyperegler for hele siden. Brug klassen `Bg` til lokale beholdere. Der er ingen monteringstilbagekald eller afmonteringshåndtag.

## Brugseksempel

```js
const canvas = $div('Bg')
```

## Stilbeskrivelse

- I `@layer base` sættes den globale sans-serif-variabelskrifttype `t`, glat rulning og skrifttypefinjustering ensartet for `html, :host`, så lokale prioriteringer i komponenter ikke overskrives
- Indstil automatisk den faste viewport-baggrund `svg/bg.svg` og den primære blækfarve `var(--c-ink, #111)` for `html, body`
- Konfigurer ensartet monospace-skrifttypen `c` for `code, kbd, samp, pre` samt værktøjsklassen `.Mono` (inkl. `.Mono > input` / `.Mono > textarea`), og aktiver `font-family: inherit` for formularstyringer
- Stilklassen `.Bg` kan anvendes direkte til baggrundsfyldning i lokale sektioner
