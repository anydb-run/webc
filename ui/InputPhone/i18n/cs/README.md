# Vstupní pole pro telefonní číslo s vyhledáváním podle kódu země nebo oblasti

Pomocí [SelectSearch](https://webc.site/zh/ui/SelectSearch) lze filtrovat podle kódu oblasti, názvu oblasti v aktuálním jazyce, anglického názvu nebo dvoumístného kódu země. Výběr provede klávesami nahoru a dolů, potvrďte klávesou Enter a zrušte klávesou Esc. Do pole telefonního čísla lze také vložit celé číslo včetně znaménka plus.

```js
const phone = InputPhone(form)
phone.init('Telefonní číslo')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Telefonní číslo', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Třetí parametr funkce `InputPhone(dom, value = '', selected = '')` určuje oblast a její kód. Jako výchozí hodnotu lze zadat místní číslo nebo celé číslo začínající znakem +; celé číslo se rozděluje podle nejdelšího kódu oblasti.
- `init(label, hint?)` aktualizuje přímo na místě štítek a nápovědu telefonního čísla. Při změně jazykového rozhraní se název oblasti aktualizuje pomocí `Intl.DisplayNames`.
- `input` představuje vstupní pole pro místní číslo. Změna kódu oblasti rovněž spustí událost `input` tohoto vstupního pole.
- `number()` vrací řetězec čísla včetně znaménka plus a kódu oblasti, přičemž odstraňuje mezery, závorky a pomlčky, ale zachovává vedoucí nuly. Pokud je kód oblasti neplatný, místní číslo prázdné, obsahuje nečíselné znaky nebo má celkem více než 15 číslic, vrací prázdný řetězec. Pravidla pro čísla jednotlivých oblastí ověřuje provozovatel služby.
- `selection()` vrací identifikátor volby složený z kódu země a kódu oblasti, například `CA+1`. Při opětovném připojení lze tuto hodnotu předat zpět, aby bylo možné rozlišit oblasti se stejným kódem.
- `preference()` vrací identifikátor vybrané oblasti; při automatickém určení vrací prázdný řetězec. Při opětovném připojení lze tuto hodnotu předat zpět, aby se zachovalo chování automatického přiřazení.
- `unmount()` zavírá rozevírací seznam, odstraňuje vazbu na úložiště a odmazává uzly, posluchače i odběry jazykových změn.

## Výchozí kód oblasti a místní paměť

Není-li zadáno výchozí číslo ani oblast, systém nejprve přečte záznam se stejným názvem. Pokud žádný záznam neexistuje, použije aktuální jazyk `LANG` z [$i18n](https://webc.site/zh/ui/$i18n) a pomocí [country](https://webc.site/zh/ui/country) odvodí běžně používanou oblast. Například pro `zh` se zvolí +86, pro `zh-TW` +886 a pro `ja` +81. Pokud oblast není v seznamu pro SMS, použije se +86. Výchozí kód oblasti se při změně jazyka mění pouze u prázdného, neupraveného vstupního pole.

Standardně se místní úložiště nečte ani do něj nezapisuje. Po volání `setName('checkout')` dostane vstupní pole název `checkout` a prostřednictvím [storeBind](https://webc.site/zh/ui/storeBind) se do `webc:phone:checkout` zaznamenají naposledy zadaná oblast, její kód a místní číslo. Instance se stejným názvem se synchronizují na stejné stránce i mezi kartami se stejným zdrojem. Nezávislá pole, například pro příjemce a kontakty, by měla používat různé názvy.

Vyprázdnění čísla ponechá kód oblasti. Volání `setName('')` zastaví synchronizaci, ale zachová aktuální hodnotu i existující záznamy. Čísla se v prohlížeči ukládají v nešifrované podobě, proto je při používání sdíleného zařízení nutné tuto funkci zapínat obezřetně.

## Zdroj kódů oblastí

Kódy oblastí byly sestaveny na základě [mezinárodních telefonních kódů Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) a doplněny o [kód Nizozemských Karibských ostrovů +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) podle [seznamu destinací SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Seznam je uložen místně; skutečná dostupnost odesílání závisí na aktivaci služby SMS.
