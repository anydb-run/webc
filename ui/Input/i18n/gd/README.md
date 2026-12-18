# Bogsa-inntrachaidh glainne leaghach le leubail snàmhach

Bogsa-inntrachaidh le leubail snàmhach air a choileanadh le CSS glan: nuair nach eil susbaint air a chur a-steach, tha an leubail meadhanach agus ag obair mar chomhairle àite; nuair a bhios fòcas air no susbaint ann mar-thà, lùghdaichidh e gu rèidh agus luitheas e suas gu leubail aig a' mhullach. A bharrachd air sin, tha e a' toirt a-mach gnìomh beag ceangail, gus an gabh an leubail agus an comhairle ùrachadh air an àite nuair a thèid cànan atharrachadh, gun susbaint an inntrachaidh no an fòcas a chall.

## Eisimpleir cleachdaidh

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Faodar an structar a leanas a sgrìobhadh gu dìreach ann an duilleag HTML statach gus na stoidhlichean CSS glan ath-chleachdadh:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Eadar-aghaidhean agus paramadairean

- `Input(dom, val = '', type = 'text', cls = '')`: Ceanglaicheas e `<label class="Input">` ri `dom` agus tilleas e `[ipt, set, unmount]`
- `ipt`: Eileamaid `<input>` thùsail; faodar `.value` a leughadh no a sgrìobhadh gu dìreach, no `.disabled = true` a shuidheachadh
- `set(label, hint?)`: Ùraicheas e teacsa an leubail snàmhach air an àite; ma thèid `hint` a thoirt seachad, ùraicheas e cuideachd an comhairle dàrna ìre nuair a tha fòcas ann (mura tèid a thoirt seachad no ma tha e falamh, cumaidh e `' '` gu fèin-obrachail gus atharrachadh staid CSS a bhrosnachadh)
- `unmount()`: Dì-cheanglaicheas e an nód agus glanaidh e

## Mìneachadh air stoidhlichean stoidhle agus staid

- `.Input`: Bogsa-inntrachaidh glainne leaghach àbhaisteach, `52px` a dh'àirde, a tha a' toirt taic do shuidheachadh loighgeach RTL agus bolg fòcais nuair a bhios e a' snàmhachadh
- `.Input.Sm`: Dreach dlùth, `42px` a dh'àirde le oirneanan `10px`, freagarrach airson bàraichean-inneal agus loidhnichean foirme còmhla
- `.Input.Mono`: Atharraicheas e susbaint an inntrachaidh gu clò le farsaingeachd chunbhalach `--font-mono`, agus cumaidh e an leubail ann an clò gun sgrìoban àbhaisteach
- `.Input.Err`: Staid dearbhaidh mearachd; atharraicheas e an oir, am bolg fòcais, an cursair agus an leubail snàmhach gu dearg rabhaidh gu h-aonadach
- `input:disabled`: Taisbeanaidh e gu fèin-obrachail staid dhì-cheangailte le cùl-raon liath leth-shoilleir agus cursair dhì-cheangailte
