# Wtyczka logowania i rejestracji za pomocą poczty e-mail

Samodzielna wtyczka kanału e-mailowego dla [Auth](../Auth/), wstrzykiwana na żądanie, umożliwiająca logowanie hasłem do konta e-mailowego, wysyłanie kodów weryfikacyjnych, resetowanie hasła oraz wywołania zwrotne rejestracji.

## Sposób użycia

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametry są przekazywane w określonej kolejności: `(login, send?, reset?, signup?)`.
- Jeśli pominięto `send` lub `signup`, przycisk rejestracji jest ukryty; jeśli pominięto `login`, `send` lub `reset`, przycisk resetowania hasła jest ukryty.
- Komponent pola wprowadzania adresu e-mail [Input](../Input/) jest ładowany na żądanie za pomocą dynamicznego `import` dopiero po otwarciu formularza e-mailowego.
- Wywołanie `off()` w dowolnym momencie odinstalowuje tę wtyczkę, a interfejs Auth na bieżąco aktualizuje pasek nawigacji oraz wejścia do rejestracji i resetowania.
