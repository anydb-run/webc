# Zadání ověřovacího kódu a odpočet do opětovného odeslání

Spusťte `webc add InputCode`. Komponenta připojí dvě vstupní pole, jedno pro účet a druhé pro ověřovací kód, a najednou nastaví dva řádky textu.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-mail', 'Ověřovací kód', 'Zadejte ověřovací kód z e-mailu')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` výchozím způsobem používá e-mail a účet je povinný. Při nesprávném formátu se pod účtem zobrazí upozornění a odesílání se zastaví. Pro SMS formulář předávejte `'tel'` a poté zavolejte `init('Telefonní číslo', 'Ověřovací kód', 'Zadejte ověřovací kód ze SMS')`.
- `init(account_label, code_label, hint?)` přímo aktualizuje obě popisky a upozornění pro ověřovací kód. Pokud upozornění vynecháte, odstraní se předchozí. Při změně jazyka se zachovají hodnoty vstupů, zaměření a odpočet.
- `sendCode(account, signal)` přijímá řetězec e-mailu nebo telefonního čísla bez prázdných znaků na začátku a na konci a `AbortSignal`. Může přímo vrátit počet čekacích sekund nebo `Promise<number>`. Ukázka výchozím způsobem vrací `60`, což znamená, že opětovné odeslání bude možné až po 60 sekundách. Při skutečném nasazení se řiďte počtem sekund vráceným serverem.
- Odpočet se spustí pouze pro kladná čísla. Hodnota `0` znamená, že kód nebyl odeslán; při vyhození chyby tlačítko vyzve k opětovnému pokusu. Během odesílání zobrazuje tlačítko animaci [Load](https://webc.site/zh/ui/Load), po úspěšném odeslání pak text 「Odesláno」 a [kruhový odpočet](https://webc.site/zh/ui/Countdown). Po najetí myší, lehkém dotyku nebo zaměření pomocí klávesnice lze zobrazit informaci o opětovném odeslání. Během odesílání a odpočtu nelze kód odeslat znovu. Odmontování komponenty zruší požadavek na odeslání.
- Po úspěšném odeslání se zaměří vstupní pole pro ověřovací kód. `code.value` je řetězec a zachovává vedoucí nuly. Po změně účtu nebo úspěšném odeslání se starý ověřovací kód i příslušné chybové upozornění vymažou. Po návratu k původnímu účtu se obnoví zbývající čas.
- `unmount()` odmontuje oba řádky, zruší požadavek a vymaže ověřovací kód, časovač i posluchače.

## Formulář již obsahuje vstupní pole pro účet

V příkladu je `initSender` funkcí `init` exportovanou touto komponentou.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Ověřovací kód', 'Zadejte ověřovací kód z e-mailu')
```

`account` je stávající nativní vstupní pole spravované formulářem. Při opětovném použití stejného `mount` lze odpočet zachovat mezi formuláři. Pro přihlášení pomocí SMS, registraci a obnovení hesla vytvořte samostatné odesílače, z nichž každý má vlastní nezávislý odpočet.

Při kombinaci s [InputPhone](https://webc.site/zh/ui/InputPhone) použijte `mount(form, phone.input, phone.number)`. Volitelný třetí parametr je funkce, která načte řetězec účtu; odesílání, ověřování změn účtu i odpočet používají celé číslo, které tato funkce vrátí.
