# WebC

Componente web funcționale minimaliste, multilingvitate la compilare cu zero overhead de rulare și un motor de site-uri statice HTML + dinamice de tip insule.

## Designul principal

- Decuplare de rulare zero față de framework: componentele exportă doar funcții pure `(dom, ...args) => unmount`, conducând direct DOM-ul nativ prin primitive fine de tip `$`
- Macro `$i18n` la compilare: în faza de build, textele multilingve sunt compilate direct în sloturi numerice și pachete fragmentate de limbă la cerere, fără overhead de closure-uri dispersate
- Lanț de distribuție zero-dependențe: `webc dl` și `webc pub` generează cod sursă al componentelor care nu necesită instalare npm, putând fi importat direct printr-un URL ESM în browser sau copiat local pentru utilizare
- Prioritate statică, insule dinamice (SSG + Islands): documentația de bază, navigarea, directorul de componente și formulele MathML sunt generate direct ca HTML semantic complet la build; căutarea, comutarea limbii, copierea codului și sandbox-urile componentelor sunt îmbunătățite progresiv prin insule ușoare

> [!TIP]
> Rulați `bun dev` în terminal pentru a previzualiza în timp real acest site la `http://127.0.0.1:3000`, cu suport pentru actualizări la cald ale fișierelor `.md`, `.pug` și `.nt`.

## Începere rapidă

```sh
bun dev
bun site --ext .html --preview
```
