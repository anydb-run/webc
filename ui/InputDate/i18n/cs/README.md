# Datum, měsíc i rok lze zadat ručně nebo vybrat z kalendáře

Podle potřeby zvolte úroveň přesnosti. Pro datum odjezdu použijte `InputDate`, pro fakturační měsíc `InputMonth` a pro rok ukončení studia `InputYear`. Měsíc a rok se nedoplní o fiktivní den ani měsíc.

```js
const departure = InputDate(form)
departure.init('Datum odjezdu')
```

## Zadávání a výběr

- Zadejte `20280229`, `2028/2/29` nebo `2028-2-29`. Po stisknutí Enteru nebo opuštění vstupního pole se hodnota zobrazí jako `2028-02-29`. Neplatné datum se ponechá v původním tvaru a zobrazí se upozornění; stisknutím Esc obnovíte poslední platnou hodnotu.
- Kliknutím na kalendář napravo nebo stisknutím ↓ ve vstupním poli jej rozbalte. Kliknutím na rok nebo měsíc v horní části můžete přejít k jinému období a tlačítky do stran měnit stránku. Každý týden začíná pondělím.
- V kalendářních buňkách se pohybujte pomocí kurzorových kláves, stránky měňte pomocí Page Up a Page Down a hodnotu potvrďte stisknutím Enteru nebo mezerníku. Stisknutím Esc kalendář sbalte; během prohlížení se již vybraná hodnota nezmění.
- V dolní části lze hodnotu vymazat nebo vybrat aktuální den, měsíc či rok podle místního nastavení zařízení.

## Úroveň přesnosti a návratové hodnoty

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Fakturační měsíc')
bill.setVal('2026-06')
graduation.init('Rok ukončení studia')
graduation.setVal('2024')
```

- Stejný modul ve výchozím nastavení exportuje `InputDate` a jmenovitě také `InputMonth` a `InputYear`. Všechny tři vstupní body přijímají kontejner pro připojení a volitelnou funkci `onChange(value)`.
- Hodnoty mají postupně tvar `YYYY-MM-DD`, `YYYY-MM` a `YYYY`, přičemž rok může být v rozmezí 0001 až 9999. Po vymazání je hodnota `''`. Upozornění se odešle pouze tehdy, když se změní uživatelsky odeslaná platná hodnota.
- `init(label)` aktualizuje plovoucí popisek. Při změně jazyka jej lze znovu zavolat; zůstane zachována aktuální hodnota, výběr i poloha při prohlížení.
- `setVal(text, notify = false)` zapíše hodnotu a upraví její formát. V případě úspěchu vrátí `true`, při neplatném vstupu `false` a ponechá původní hodnotu. Předáním `true` lze při změně hodnoty odeslat upozornění.
- `getVal()` vrátí poslední odeslanou platnou hodnotu. `input` představuje nativní vstupní pole a podporuje nastavení atributů `name`, `required` a `disabled`. Původní nezadaný text lze přečíst pomocí `input.value`.
- `unmount()` sbalí kalendář a odstraní jeho uzly i posluchače událostí.
