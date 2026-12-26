# Agardar a confirmación do usuario antes de executar a operación

Aplicable a operacións que requiren unha nova confirmación, como actualizar tokens ou eliminar rexistros. Se se preme en confirmar, devolve `true`; se se cancela, se preme en Esc, se fai clic na máscara ou no botón de peche inferior, devolve `false`. Unha vez pechada a xanela emerxente e restaurado o foco orixinal, a parte que a chamou decidirá se inicia a solicitude.

```js
if (await Confirm('Actualizar o token?')) await refresh()
```

## Nomear os botóns segundo a operación

```js
const accepted = await Confirm(
  'Eliminar o token?',
  'Unha vez eliminado, non se poderá recuperar e as aplicacións asociadas perderán o permiso de acceso.',
  'Eliminar o token',
  'Manter'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` devolve `Promise<boolean>`. O título é obrigatorio; a explicación está oculta por defecto e os botóns mostran por defecto «Confirmar» e «Cancelar».
- Todo o texto móstrase como texto plano. Ao abrirse, o foco sitúase no botón de cancelación; con Tab pódese alternar entre os botóns, e con Enter ou Espazo execútase a operación actual.
- Cada chamada agarda de forma independente. Se se abren varias xanelas superpostas, Esc só cancela a que está na parte superior.

## Actualizar o texto e pechar anticipadamente

```js
const [result, init, close] = confirmOpen('Eliminar o token?')
init('Eliminar o token?', 'Unha vez eliminado, non se poderá recuperar.', 'Eliminar', 'Manter')
```

- Chamando a `init(title, detail?, accept?, cancel?)` dentro do callback `$i18n` da páxina, pódese actualizar o texto no lugar e conservar o foco. O texto predeterminado dos botóns actualízase segundo o idioma.
- Cando se descarga a páxina, chámaselle a `close()` para cancelar unicamente esta confirmación; chamadas repetidas non teñen efecto. O valor devolto por `await result` é o mesmo que o de `await Confirm(...)`.
- Cando se personaliza o deseño de [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` devolve `[init, unmount]`. Ao premer nun botón, chámase a `done(true)` ou `done(false)`, e a capa exterior xestiona o peche e a descarga.
