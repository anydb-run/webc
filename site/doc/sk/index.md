# WebC

Minimalistické funkcionálne webové komponenty, viacjazyčné kompilácie bez runtime nákladov a statický HTML + dynamický ostrovný systém webových stránok.

## Základný dizajn

- Žiadna väzba na runtime rámec: komponenty exportujú iba čisté funkcie `(dom, ...args) => unmount` a prostredníctvom jemne granularných `$` primitív priamo ovládajú natívny DOM
- Kompilačné makro `$i18n`: počas zostavovania sa viacjazyčné texty priamo kompilujú do numerických slotov a do jazykových balíkov rozdelených podľa potreby s nulovou rozptýlenou záväzkovou nákladnosťou
- Reťazec distribúcie bez závislostí: `webc dl` a `webc pub` generujú zdrojový kód komponentov, ktorý nevyžaduje inštaláciu cez npm a možno ho priamo importovať ako ESM URL v prehliadači alebo použiť po lokálnom skopírovaní
- Statický prístup ako predvolený, dynamické ostrovy (SSG + Islands): základné dokumenty, navigácia, katalóg komponentov a vzorce v MathML sa počas zostavovania priamo vygenerujú ako úplný sémantický HTML; vyhľadávanie, prepínanie jazykov, kopírovanie kódu a pieskoviská komponentov sa postupne rozšíria pomocou ľahkých ostrovov

> [!TIP]
> Spustením `bun dev` v termináli môžete na adrese `http://127.0.0.1:3000` v reálnom čase náhliadnuť na túto lokalitu; podporuje sa horúce aktualizovanie súborov `.md`, `.pug` a `.nt`.

## Rýchly štart

```sh
bun dev
bun site --ext .html --preview
```
