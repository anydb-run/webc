# Vstupné pole pre telefónne čísla s vyhľadávaním kódov krajín a regiónov

Pomocou [SelectSearch](https://webc.site/zh/ui/SelectSearch) možno filtrovať podľa kódu oblasti, názvu regiónu v aktuálnom jazyku, anglického názvu alebo dvojmiestneho kódu regiónu. Výber vykonajte šípkami hore a dole, potvrďte klávesom Enter a zrušte klávesom Esc. Do poľa telefónneho čísla možno tiež vložiť celé číslo s predvoľbou +.

```js
const phone = InputPhone(form)
phone.init('Telefónne číslo')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Telefónne číslo', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Tretí parameter funkcie `InputPhone(dom, value = '', selected = '')` určuje región a kód oblasti. Ako počiatočnú hodnotu možno zadať miestne číslo alebo celé číslo začínajúce symbolom +; celé číslo sa rozdelí podľa najdlhšieho kódu oblasti.
- Funkcia `init(label, hint?)` aktualizuje na mieste štítok a nápovedu telefónneho čísla. Pri prepnutí jazyka používateľského rozhrania sa názov regiónu aktualizuje pomocou prehliadačovej funkcie `Intl.DisplayNames`.
- `input` je vstupné pole pre miestne číslo. Pri prepnutí kódu oblasti sa spustí aj udalosť `input` tohto vstupného poľa.
- `number()` vracia reťazec čísla s predvoľbou + a kódom oblasti, pričom odstraňuje medzery, zátvorky a pomlčky, ale zachováva vedúce nuly. Ak je kód oblasti neplatný, miestne číslo je prázdne, obsahuje nečíselné znaky alebo má celkovo viac než 15 číslic, vracia prázdny reťazec. Pravidlá pre čísla jednotlivých regiónov overuje prevádzkovateľ služby.
- `selection()` vracia identifikátor možnosti pozostávajúci z kódu regiónu a kódu oblasti, napríklad `CA+1`. Pri opätovnom pripojení možno túto hodnotu odovzdať späť, aby sa rozlíšili regióny s rovnakým kódom oblasti.
- `preference()` vracia identifikátor vybraného regiónu; pri automatickom určení vracia prázdny reťazec. Pri opätovnom pripojení možno túto hodnotu odovzdať späť, aby sa zachovalo správanie automatického párovania.
- `unmount()` zatvára rozbaľovací zoznam, odstraňuje väzbu na úložisko a odstráni uzly, odpočúvače aj odber jazyka.

## Predvolený kód oblasti a lokálne uloženie

Ak nie je zadané počiatočné číslo ani región, systém najprv načíta záznam s rovnakým názvom. Ak žiadny záznam neexistuje, použije aktuálny jazyk `LANG` z [$i18n](https://webc.site/zh/ui/$i18n) a pomocou [country](https://webc.site/zh/ui/country) určí bežne používaný región. Napríklad pre `zh` sa vyberie +86, pre `zh-TW` +886 a pre `ja` +81. Ak región nie je uvedený v zozname SMS, použije sa +86. Predvolený kód oblasti sa pri zmene jazyka mení iba v prázdnom, neupravenom vstupnom poli.

Štandardne sa lokálne úložisko nečíta ani doň sa nezapisuje. Po volaní `setName('checkout')` dostane vstupné pole názov `checkout` a pomocou [storeBind](https://webc.site/zh/ui/storeBind) sa do `webc:phone:checkout` zaznamenajú naposledy zadaný región, kód oblasti a miestne číslo. Inštancie s rovnakým názvom sa synchronizujú na rovnakej stránke a medzi kartami s rovnakým pôvodom. Nezávislé polia, ako sú príjemca a kontakty, by mali používať odlišné názvy.

Vymazanie čísla ponechá kód oblasti. Volanie `setName('')` zastaví synchronizáciu a zachová aktuálnu hodnotu aj existujúce záznamy. Čísla sa v prehliadači ukladajú v nešifrovanej podobe, preto ich pri zdieľanom zariadení aktivujte s opatrnosťou.

## Zdroj kódov oblastí

Kódy oblastí boli zostavené na základe [kódov medzinárodných telefonických služieb Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) a doplnené o [kód oblasti Holandské Karibské ostrovy +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) podľa [zoznamu destinácií SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Zoznam sa ukladá lokálne; skutočná dostupnosť odosielania závisí od aktivácie služby SMS.
