# Plynulé hedvábné pozadí plátna s jemným leskem

Poskytuje jednotné světle šedobílé hedvábné pozadí s jemným leskem a základní reset typografie pro celý web. Třídu `.Bg` lze znovu použít pro samostatné kontejnery plátna.

## Klíčové body integrace

V vstupním bodu aplikace stačí jednou importovat `import './ui/Bg/_.js'`, čímž se aplikují pravidla pozadí a písma pro celou stránku. Pro lokální kontejnery použijte třídu `Bg`. Neexistuje žádný mount callback ani unmount handle.

## Příklad použití

```js
const canvas = $div('Bg')
```

## Popis stylů

- V `@layer base` jednotně nastavte pro `html, :host` globální bezpatkové proměnlivé písmo `t`, plynulé rolování a jemné ladění písma, aby nedošlo k přepsání lokální priority komponent
- Automaticky nastavte pro `html, body` pevné pozadí viewportu `svg/bg.svg` a hlavní inkoustovou barvu `var(--c-ink, #111)`
- Pro `code, kbd, samp, pre` a nástrojovou třídu `.Mono` (včetně `.Mono > input` / `.Mono > textarea`) jednotně nakonfigurujte monospacované písmo `c` a pro formulářové prvky povolte `font-family: inherit`
- Stylovou třídu `.Bg` lze přímo použít k vyplnění pozadí lokálních bloků
