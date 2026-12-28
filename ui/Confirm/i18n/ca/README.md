# Espera la confirmació de l'usuari abans d'executar l'operació

Es aplica a operacions que requereixen una nova confirmació, com ara actualitzar un fitxer de renovació o suprimir registres. En fer clic a «Confirma» es retorna `true`; en cancel·lar, prémer Esc, fer clic sobre la superposició o sobre el botó de tancament inferior es retorna `false`. Un cop es tanqui el finestret i es restableixi el focus original, el cridador decidirà si iniciar la sol·licitud.

```js
if (await Confirm('Actualitza el fitxer de renovació?')) await refresh()
```

## Nomena els botons segons l'operació

```js
const accepted = await Confirm(
  'Suprimeix el fitxer de renovació?',
  'Un cop suprimit, no es podrà restaurar; les aplicacions associades perdran l'autorització d'accés.',
  'Suprimeix el fitxer de renovació',
  'Mantén'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` retorna `Promise<boolean>`. El títol és obligatori; la descripció queda ocultada per defecte i els botons mostren «Confirma» i «Cancel·la» per defecte.
- Tots els textos es mostren com a text pla. En obrir-se, el focus queda al botó de cancel·lació; amb Tab es canvia entre botons i amb Retorn o Espai s'executa l'operació actual.
- Cada crida espera de manera independent. Quan s'obren finestres superposades, Esc només cancel·la la que està a la capa superior.

## Actualitza els textos i tanca anticipadament

```js
const [result, init, close] = confirmOpen('Suprimeix el fitxer de renovació?')
init('Suprimeix el fitxer de renovació?', 'Un cop suprimit, no es podrà restaurar.', 'Suprimeix', 'Mantén')
```

- En cridar `init(title, detail?, accept?, cancel?)` des del callback `$i18n` de la pàgina, s'actualitzen els textos in situ i es conserva el focus. Els textos predeterminats dels botons s'actualitzen segons l'idioma.
- En descarregar la pàgina, crida `close()` per cancel·lar únicament aquesta confirmació; les crides repetides no tenen cap efecte. El valor retornat per `await result` és el mateix que el d'`await Confirm(...)`.
- En personalitzar el disseny de [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` retorna `[init, unmount]`. En fer clic en un botó es crida `done(true)` o `done(false)`; la capa externa gestiona el tancament i la desinstal·lació.
