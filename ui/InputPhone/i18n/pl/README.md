# Pole do wprowadzania numeru telefonu z wyszukiwaniem numerów kierunkowych krajów lub regionów

Użyj [SelectSearch](https://webc.site/zh/ui/SelectSearch), aby filtrować według numeru kierunkowego, nazwy regionu w bieżącym języku, nazwy angielskiej lub dwucyfrowego kodu regionu. Wybieraj za pomocą klawiszy strzałek w górę i w dół, zatwierdzaj Enterem, a anuluj Esc. Możesz również wkleić pełny numer z symbolem plusa w polu numeru telefonu.

```js
const phone = InputPhone(form)
phone.init('Numer telefonu')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Numer telefonu', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` – trzeci parametr określa region i numer kierunkowy. Wartość początkową można podać jako numer lokalny lub pełny numer zaczynający się od +; pełny numer jest dzielony według najdłuższego numeru kierunkowego.
- `init(label, hint?)` aktualizuje w miejscu etykietę i podpowiedź numeru telefonu. Podczas zmiany języka interfejsu nazwy regionów są aktualizowane przez `Intl.DisplayNames` przeglądarki.
- `input` to pole do wprowadzania numeru lokalnego. Zmiana numeru kierunkowego również wyzwala zdarzenie `input` tego pola.
- `number()` zwraca ciąg znaków numeru z symbolem plusa i numerem kierunkowym, usuwając spacje, nawiasy i myślniki, ale zachowując wiodące zera. Zwraca pusty ciąg, gdy numer kierunkowy jest nieprawidłowy, numer lokalny jest pusty, zawiera znaki inne niż cyfry lub ma łącznie więcej niż 15 cyfr. Zasady numeracji poszczególnych regionów weryfikuje strona biznesowa.
- `selection()` zwraca identyfikator opcji składający się z kodu regionu i numeru kierunkowego, np. `CA+1`. Przekazanie tej wartości ponownie po zamontowaniu pozwala rozróżnić regiony o wspólnym numerze kierunkowym.
- `preference()` zwraca wybrany identyfikator regionu; przy automatycznym wyznaczaniu zwraca pusty ciąg. Przekazanie tej wartości ponownie po zamontowaniu pozwala zachować zachowanie automatycznego dopasowania.
- `unmount()` zamyka rozwijane okno, odłącza powiązanie z pamięcią, usuwa węzły, nasłuchiwacze i subskrypcje językowe.

## Domyślny numer kierunkowy i pamięć lokalna

Jeśli nie określono początkowego numeru ani regionu, priorytetowo odczytywany jest rekord o tej samej nazwie. W przypadku braku rekordu używany jest bieżący język `LANG` z [$i18n](https://webc.site/zh/ui/$i18n), a popularny region jest wyznaczany przez [country](https://webc.site/zh/ui/country). Na przykład `zh` → +86, `zh-TW` → +886, `ja` → +81. Jeśli regionu nie ma na liście wiadomości SMS, używany jest +86. Tylko puste pole wprowadzania, w którym nie wprowadzono zmian, podąża za zmianą języka i dostosowuje domyślny numer kierunkowy.

Domyślnie dane nie są odczytywane ani zapisywane w pamięci lokalnej. Po wywołaniu `setName('checkout')` pole wprowadzania otrzymuje `name` o wartości `checkout`, a za pomocą [storeBind](https://webc.site/zh/ui/storeBind) w `webc:phone:checkout` zapisywane są ostatnio wprowadzone region, numer kierunkowy i numer lokalny. Instancje o tej samej nazwie są synchronizowane w obrębie tej samej strony oraz kart o tym samym pochodzeniu. Niezależne pola, takie jak dane odbiorcy czy kontaktów, powinny używać różnych nazw.

Wyczyszczenie numeru zachowuje numer kierunkowy. Wywołanie `setName('')` zatrzymuje synchronizację, zachowując bieżącą wartość i istniejące rekordy. Numery są przechowywane w przeglądarce w postaci jawnej, dlatego należy ostrożnie włączać tę funkcję na urządzeniach współdzielonych.

## Źródło numerów kierunkowych

Numery kierunkowe zostały zebrane na podstawie [międzynarodowych kodów telefonicznych Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) i uzupełnione o [kody Karaibów Holenderskich +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) zgodnie z [listą kierunków wysyłania wiadomości SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Lista jest przechowywana lokalnie, a faktyczny zakres wysyłania zależy od zakresu aktywacji usługi SMS.
