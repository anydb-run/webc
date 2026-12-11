# Styles des badges de comptage et des pastilles de statut

Pastille de badge minimaliste au style pur (`.Badge`), avec une mise en page par défaut à chiffres tabulaires et des variantes sémantiques intégrées : standard, principale, succès et avertissement.

## Exemples d'utilisation

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Description des classes de style

- `.Badge` : pastille de comptage de base grise aux coins arrondis, activant les chiffres tabulaires via `tabular-nums`
- `.Badge.Main` : étiquette de statut principale bleue et semi-transparente
- `.Badge.Ok` : étiquette positive verte et semi-transparente
- `.Badge.Err` : étiquette d'avertissement rouge et semi-transparente
