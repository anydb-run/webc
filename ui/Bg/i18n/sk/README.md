# Plynulé hodvábne pozadie plátna s jemným leskom

Poskytuje jednotné svetlošedobiele hodvábne pozadie s jemným leskom a základné vynulovanie typografie pre celý web; triedu `.Bg` možno opätovne použiť v samostatných kontajneroch plátna.

## Body napojenia

Na vstupe do aplikácie raz importujte `import './ui/Bg/_.js'`, čím sa aplikujú pravidlá pozadia a písma pre celú stránku. Pre lokálne kontajnery použite triedu `Bg`. Neexistujú žiadne kallbacky pri pripojení ani ovládače pri odpojení.

## Príklad použitia

```js
const canvas = $div('Bg')
```

## Popis štýlu

- V `@layer base` jednotne nastavte pre `html, :host` globálne bezpatkové variabilné písmo `t`, plynulé rolovanie a jemné doladenie písma, aby sa neprekrývala lokálna priorita komponentov
- Automaticky nastavte pre `html, body` pevné pozadie viewportu `svg/bg.svg` a hlavnú farbu čierneho `var(--c-ink, #111)`
- Pre `code, kbd, samp, pre` a nástrojovú triedu `.Mono` (vrátane `.Mono > input` / `.Mono > textarea`) jednotne nakonfigurujte monospacované písmo `c` a pre formulárové prvky zapnite `font-family: inherit`
- Triedu `.Bg` možno priamo použiť na vyplnenie pozadia lokálnych blokov
