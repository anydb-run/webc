# Iontrú cód fíoraithe agus cuntas siar ar athsheoladh

Rith `webc add InputCode`. Ceanglaíonn comhpháirt amháin dhá bhosca iontrála, ceann don chuntas agus ceann don chód fíoraithe, agus socraítear dhá líne theachtaireachta in aon am amháin.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Ríomhphost', 'Cód fíoraithe', 'Cuir isteach an cód fíoraithe ón ríomhphost')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` úsáideann ríomhphost mar rogha réamhshocraithe agus tá an cuntas riachtanach. Má tá an fhoirm neamhcheart, taispeántar fógra faoin gcuntas agus stopann an t-athsheoladh. I gcás foirm téacs, cuir `'tel'` isteach agus ansin glaoigh ar `init('Uimhir theileafóin', 'Cód fíoraithe', 'Cuir isteach an cód fíoraithe ón téacs')`.
- `init(account_label, code_label, hint?)` nuashonraíonn sé an dá lipéad agus an fhógra maidir leis an gcód fíoraithe in áit. Má fhaightear an fhógra ar lorg, scriostar an seanfhógra. Nuair a athraítear an teanga, coinnítear na luachanna iontrála, an fócas agus an cuntas siar.
- `sendCode(account, signal)` glacann sé le string ríomhphoist nó uimhir theileafóin, gan spásanna ag an tús ná ag an deireadh, agus le `AbortSignal`. Is féidir leis an uimhir soicindí le fanacht a thabhairt ar ais go díreach, nó `Promise<number>` a thabhairt ar ais. Sa léirithe, tugtar `60` ar ais mar rogha réamhshocraithe, is é sin, ligtear athsheoladh tar éis 60 soicind. I gcur chun feidhme fíor, úsáidtear an uimhir soicindí a thugann an freastalaí ar ais.
- Ní thosaíonn cuntas siar ach má tá an luach ina uimhir dheimhneach. Ciallaíonn `0` nach ndearnadh an t-athsheoladh; má tharlaíonn earráid, taispeántar fógra ar an gcnaipe chun iarracht eile a dhéanamh. Le linn an athsheolta, taispeántar beochan [Load](https://webc.site/zh/ui/Load) ar an gcnaipe; tar éis athsheoladh rathúil, taispeántar «Seolta» agus [cuntas siar ciorclach](https://webc.site/zh/ui/Countdown). Is féidir an fógra athsheolta a fheiceáil trí chliceáil air, trí bhearradh a dhéanamh air nó trí fhócas a chur air leis an méarchlár. Ní féidir an t-athsheoladh a dhéanamh arís agus é ar siúl nó agus an cuntas siar ar siúl. Nuair a dhícheanglaítear an comhpháirt, cuirtear stop leis an iarratas athsheolta.
- Tar éis an t-athsheoladh rathúil, cuirtear fócas ar bhosca iontrála an chóid fíoraithe. Is string é `code.value` agus coinnítear na nialais ag an tús. Nuair a athraítear an cuntas nó tar éis athsheoladh rathúil, scriostar an seanchód fíoraithe agus a fhógra earráide. Nuair a fhilltear ar an sean-chuntas, déantar an t-am fágtha a athchur.
- `unmount()` dícheanglaíonn an dá líne, cuireann sé stop leis an iarratas agus glanann sé an cód fíoraithe, an t-amadóir agus na cluasairí.

## Bosca iontrála cuntais ann cheana sa fhoirm

Sa sampla, is é `initSender` an `init` a eascraíonn as an gcomhpháirt seo.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Cód fíoraithe', 'Cuir isteach an cód fíoraithe ón ríomhphost')
```

`account` is bosca iontrála dúchasach atá ann cheana agus is é an fhoirm a bhainistíonn é. Trí an `mount` céanna a athúsáid, is féidir an cuntas siar a choinneáil idir foirmeacha. Cruthaítear seoltaí ar leithligh don teileafón, don chlárú agus don phasfhocal a athshocrú, agus déantar cuntas siar neamhspleách ar gach ceann acu.

Nuair a chomhcheanglaítear [InputPhone](https://webc.site/zh/ui/InputPhone), úsáidtear `mount(form, phone.input, phone.number)`. Is feidhm roghnach í an tríú paraiméadar a léann string an chuntais; úsáidtear an uimhir iomlán a thugann sí ar ais chun an t-athsheoladh a dhéanamh, athrú an chuntais a bhrath agus an cuntas siar a riar.
