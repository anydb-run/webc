# Fuirich air dearbhadh an neach-cleachdaidh mus tèid an obrachadh a chur an gnìomh

Freagarrach airson obrachaidhean a dh’fheumas dearbhadh a-rithist, leithid ath-nuadhachadh token, sguabadh clàran, msaa. Ma bhriogas tu air «Dearbhaich», thillidh e `true`; ma chuireas tu dheth, ma bhrùthas tu Esc, ma bhriogas tu air a’ chòmhdach no air a’ phutain dùnaidh gu h-ìosal, thillidh e `false`. Às dèidh don phop-up dùnadh agus don fòcas tùsail a bhith air a thilleadh, co-dhùnaidh an neach-gairm an tòisich e iarrtas.

```js
if (await Confirm('Ath-nuadhachadh an token?')) await refresh()
```

## Cuir ainm air na putanan a rèir an obair

```js
const accepted = await Confirm(
  'Sguab an token?',
  'Cha ghabh e a lorg às dèidh sguabadh; caillidh na h-aplacaidean co-cheangailte an cead ruigsinnachd.',
  'Sguab an token'
  'Cùm'
)
if (accepted) await removeToken()
```

- Tha `Confirm(title, detail?, accept?, cancel?)` a’ tilleadh `Promise<boolean>`. Tha an tiotal riatanach; tha am mìneachadh falaichte mar bhunaiteach, agus tha na putanan a’ sealltainn «Dearbhaich» agus «Cuir dheth» mar bhunaiteach.
- Tha an teacsa gu lèir air a shealltainn mar theacsa lom. Nuair a thèid a chur air bhog, tha an fòcas air a’ phutain «Cuir dheth»; brùth Tab gus gluasad eadar na putanan, agus brùth Enter no Spàs gus an obair làithreach a chur an gnìomh.
- Tha gach gairm a’ feitheamh gu neo-eisimeileach. Nuair a tha iad air an cur air bhog aon air mullach a chèile, chan eil Esc a’ cur dheth ach am fear as àirde.

## Ùrachadh teacsa is dùnadh tràth

```js
const [result, init, close] = confirmOpen('Sguab an token?')
init('Sguab an token?', 'Cha ghabh e a lorg às dèidh sguabadh.', 'Sguab', 'Cùm')
```

- Ann an cùl-taic `$i18n` na duilleige, gairm `init(title, detail?, accept?, cancel?)` gus an teacsa ùrachadh air an àite agus am fòcas a chumail. Thèid teacsa bunaiteach nam putanan ùrachadh a rèir a’ chànan.
- Nuair a thèid an duilleag a dhì-luchdadh, gairm `close()`; chan eil seo ach a’ cur dheth an dearbhadh seo, agus cha bhith buaidh ann ma thèid a gairm a-rithist. Tha luach tilleadh `await result` co-ionann ri `await Confirm(...)`.
- Ma tha thu a’ gnàthachadh leudachadh [Box](https://webc.site/zh/ui/Box), thilleas `confirmMount(card, done)` `[init, unmount]`. Nuair a bhriogas tu air putan, thèid `done(true)` no `done(false)` a gairm; bidh an còmhdach a-muigh a’ riaghladh an dùnadh is an toirt air falbh.
