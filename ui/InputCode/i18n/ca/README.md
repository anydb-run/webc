# Introducció del codi de verificació i recompte enrere per tornar a enviar-lo

Executeu `webc add InputCode`. Un component munta dos camps d'entrada, un per al compte i l'altre per al codi de verificació, i permet configurar dues línies de text en una sola operació.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Correu electrònic', 'Codi de verificació', 'Introduïu el codi de verificació del correu')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` utilitza el correu electrònic per defecte i requereix un compte. Si el format és incorrecte, mostra un avís sota el camp del compte i impedeix l'enviament. Per als formularis de missatges de text, passeu `'tel'` i, a continuació, crieu `init('Número de telèfon', 'Codi de verificació', 'Introduïu el codi de verificació del missatge de text')`.
- `init(account_label, code_label, hint?)` actualitza in situ les dues etiquetes i l'avís del codi de verificació. Si s'omet l'avís, s'esborra l'anterior. En canviar d'idioma es conserven els valors introduïts, el focus i el recompte enrere.
- `sendCode(account, signal)` rep una cadena de correu electrònic o número de telèfon sense espais inicials ni finals, juntament amb un `AbortSignal`. Pot retornar directament els segons d'espera o bé un `Promise<number>`. L'exemple retorna `60` per defecte, és a dir, permet tornar a enviar-lo al cap de 60 segons. En una integració real, cal utilitzar els segons retornats pel servidor.
- Només un nombre positiu inicia el recompte enrere. Un valor retornat de `0` indica que no s'ha enviat res; si es produeix un error, el botó mostra un avís per tornar-ho a intentar. Durant l'enviament, el botó mostra l'animació [Load](https://webc.site/zh/ui/Load); un cop enviat correctament, mostra «Enviat» i el [recompte enrere circular](https://webc.site/zh/ui/Countdown). En passar-hi el cursor, tocar-lo o seleccionar-lo amb el teclat es pot consultar l'avís per tornar a enviar-lo. No es pot tornar a enviar mentre l'enviament o el recompte enrere siguin actius. Desmuntar el component cancel·la la petició d'enviament.
- Un cop l'enviament és correcte, el focus es desplaça al camp del codi de verificació. `code.value` conté una cadena que conserva els zeros inicials. En canviar de compte o després d'un enviament correcte, s'esborren tant el codi de verificació antic com els avisos d'error corresponents. En tornar al compte anterior, es restaura el temps restant.
- `unmount()` desmunta les dues línies, cancel·la la petició i neteja el codi de verificació, el temporitzador i els escoltadors.

## Formulari que ja disposa d'un camp d'entrada per al compte

En l'exemple, `initSender` és la funció `init` exportada per aquest component.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Codi de verificació', 'Introduïu el codi de verificació del correu')
```

`account` és un camp d'entrada natiu existent gestionat pel formulari. Reutilitzar el mateix `mount` permet conservar el recompte enrere entre formularis. Per iniciar sessió, registrar-se i restablir la contrasenya mitjançant missatges de text, es creen emissors separats, cadascun amb el seu propi recompte.

Quan es combini amb [InputPhone](https://webc.site/zh/ui/InputPhone), utilitzeu `mount(form, phone.input, phone.number)`. El tercer paràmetre, opcional, és una funció que llegeix la cadena del compte; tant l'enviament com la detecció de canvis en el compte i el recompte enrere utilitzen el número complet retornat per aquesta funció.
