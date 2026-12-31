# Zadávanie overovacieho kódu a odpočítavanie do opätovného odosielania

Spustite `webc add InputCode`. Jedna komponenta namontuje dva vstupné polia – pre účet a pre overovací kód – a naraz nastaví dva riadky textu.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-mail', 'Overovací kód', 'Zadajte overovací kód z e-mailu')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` predvolene používa e-mail, účet je povinný. Pri nesprávnom formáte sa pod položkou účtu zobrazí upozornenie a odoslanie sa zastaví. Pre SMS formulár odovzdajte `'tel'` a následne zavolajte `init('Telefónne číslo', 'Overovací kód', 'Zadajte overovací kód zo SMS')`.
- `init(account_label, code_label, hint?)` aktualizuje na mieste oba štítky aj upozornenie k overovaciemu kódu. Ak sa upozornenie vynechá, staré sa vymaže. Pri prepnutí jazyka sa zachovajú zadané hodnoty, zameranie a odpočítavanie.
- `sendCode(account, signal)` prijíma reťazec e-mailu alebo telefónneho čísla bez úvodných a koncových medzier a `AbortSignal`. Môže priamo vrátiť počet čakacích sekúnd alebo `Promise<number>`. Ukážka predvolene vráti `60`, t. j. opätovné odoslanie je povolené až po 60 sekundách. Pri produkčnom napojení sa riadte počtom sekúnd vráteným serverom.
- Odpočítavanie sa spustí iba pri kladnej hodnote. Hodnota `0` znamená, že kód nebol odoslaný; pri vyhodení výnimky tlačidlo vyzve na opakovanie. Počas odosielania zobrazuje tlačidlo animáciu [Load](https://webc.site/zh/ui/Load), po úspešnom odoslaní text „Odoslané" a [kruhové odpočítavanie](https://webc.site/zh/ui/Countdown). Najetím kurzora, ľahkým dotykom alebo zameraním klávesnicou je možné zobraziť informáciu o opätovnom odoslaní. Počas odosielania aj odpočítavania nie je možné kód odoslať znova. Odmontovanie komponenty zruší čakajúcu požiadavku na odoslanie.
- Po úspešnom odoslaní sa zameria vstupné pole overovacieho kódu. `code.value` je reťazec, ktorý zachováva úvodné nuly. Po prepnutí účtu alebo úspešnom odoslaní sa starý overovací kód aj s príslušným chybovým hlásením vymažú. Po návrate k pôvodnému účtu sa obnoví zostávajúci čas.
- `unmount()` odmontuje oba riadky, zruší požiadavku a vyčistí overovací kód, časovač aj odpočúvače.

## Formulár už obsahuje vstupné pole pre účet

V príklade je `initSender` to isté, čo `init` exportovaná touto komponentou.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Overovací kód', 'Zadajte overovací kód z e-mailu')
```

`account` je existujúce natívne vstupné pole, ktoré spravuje formulár. Opätovné použitie toho istého `mount` umožňuje zachovať odpočítavanie aj naprieč formulármi. Prihlásenie cez SMS, registrácia a obnova hesla vytvoria každý vlastný odosielač so samostatným odpočítavaním.

Pri kombinácii s [InputPhone](https://webc.site/zh/ui/InputPhone) použite `mount(form, phone.input, phone.number)`. Voliteľný tretí parameter je funkcia na načítanie reťazca účtu; odosielanie, kontrola zmeny účtu aj odpočítavanie používajú úplné číslo, ktoré táto funkcia vráti.
