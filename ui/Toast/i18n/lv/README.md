# Stackējama viegla paziņojumu josla (atbalsta parasto un kļūdas stāvokli)

Ekrāna augšējā labajā stūrī sarakstā tiek parādītas ziņojumu joslas, kuras var aizvērt manuāli vai kuras pazūd automātiski.

## 1. izmantošanas piemērs

```js
2. toast('Izmaiņas saglabātas', 3)
Tīkla pieprasījums neizdevās
```

## Parametri un izvade

- parāda paziņojuma joslu un atgriež aizvēršanas funkciju `close()`; ja `timeout_s = 0`, tā netiek aizvērta automātiski
- parāda sarkanā kļūdas stilā noformētu paziņojuma joslu
- noklusējuma eksports ir tāds pats kā `toast`
