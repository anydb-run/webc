# Základní materiály a design tokeny pro tekuté sklo

Poskytuje celostránkově jednotné tokeny vizuálních a layoutových proměnných v `:root` CSS a také třídu `.Lg` pro poloprůhledný povrch z tekutého skla; hostitel může přepsáním proměnných jednoduše přizpůsobit motiv i šířku stránky.

## Klíčové body integrace

Do vstupního bodu komponentu s materiálem skla importujte `./ui/Lg/_.js`. Kontejneru přímo přidejte třídu `Lg` nebo v jeho stylu odkazujte na následující proměnné. Přepsání motivu aplikujte na příslušný kontejner, registrace JavaScriptových zpětných voleb není nutná.

## Příklad použití

```js
const panel = $div('Lg')
```

## Univerzální ikony

Pro odkazování na `--ico-chevron` (zlomená šipka), `--ico-check` (zaškrtka) nebo `--ico-clear` (kruhové odstranění) použijte `mask-image` a nastavte `currentColor`, aby ikona kopírovala barvu textu. Zlomená šipka je výchoze orientována doprava. Nastavení `scale var(--ico-forward-x) 1` označuje postup vpřed, zatímco `scale var(--ico-back-x) 1` označuje návrat. Směr se řídí nejbližším kontejnerem s `dir="rtl"` nebo `dir="ltr"`.

## Vestavěné proměnné a styly

- Barevné tokeny: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Povrchové přechody a textura nadpisů: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` a jednotně definované opakovatelné přechody `--bg-ctl` (skleněný povrch tlačítek/vybíracích prvků), `--bg-err` (varovná červená), `--bg-hint` (světlý nádech barevného motivu), `--bg-lift`/`--bg-lift-hot` (světlý zvýšený povrch a stav při najetí) a `--bg-code` (pozadí kódu); komponenty přímo odkazují pomocí `var(--bg-*)` a již nemusí definovat vlastní záložní přechod
- Tokeny rozvržení a rytmu: `--w-max` (globální maximální šířka kontejneru, výchozí `1360px`), `--pad-x` (desktop `24px` / mobil `16px`), `--sp-sec` (horní mezera nad nadpisy kapitol `16px` / mobil `14px`), `--nav-top` (horní posun přichyceného postranního panelu `68px`, při sbaleném stavu `:root.NavHide` se automaticky přepne na `16px`)
- `.Lg` poskytuje poloprůhledné matné pozadí, tenké ohraničení a horní zvýraznění.
- `.LgPanel` poskytuje ohraničení, stín a omezení velikosti zobrazení pro vyskakovací panel. `.LgOption` pomocí Flexu zarovnává název možnosti a pomocný text do samostatných sloupců.
- `.LgEllipsis` zobrazí jednořádkový text přesahující dostupnou šířku jako elipsu. Je-li umístěn ve vloženém kontejneru Flex, nastavte potřebnému nadřazenému prvku, který se má zmenšovat, hodnotu `min-width: 0`.
