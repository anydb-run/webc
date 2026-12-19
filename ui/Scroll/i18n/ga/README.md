# Comhpháirt éadrom de chomhdhéanadh scrollbharra fhíorúil fhorleagtha

Folaítear na scrollbharraí dúchasacha agus tarraingítear sleamhnáin tarraingthe ar snámh ar an dá ais, cothrománach agus ingearach.

## Príomhphointí nascailte

Ar dtús, tabhair don óstach airde nó leithead in-aimseartha, agus ansin ceangail an fo-ábhar leis an `inner` a thugtar ar ais. Tar éis ábhar a chur isteach nó a bhaint go haistíomhach, nó tar éis é a athrú ó bhfolach go infheicthe, glaoigh ar `sync()` chun an barra scrolaithe a nuashonrú. Sula ndéantar é a dhíshuiteáil, glan an fo-ábhar ar dtús, agus ansin glaoigh ar `unmount()`.

## Sampla úsáide

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paraiméadair agus luachanna ar ais

- nóid ósta an fhréamhchreathaigh le hard nó leithead socraithe
- `axis` treo scrolláid, `'v'` (ingearach) nó `'h'` (cothrománach)
- Is ainm clasa stíle breise é `cls`. I gcás liostaí ingearacha ar airde éagsúil, amhail boscaí anuasacha, úsáid `Scroll(container, 'v', 'Fit')` agus socraigh `max-height` ar bhunchomhartha an ghnéithe scrolaithe `.Scroll.V.Fit`. Nuair nach bhfuil mórán ábhair ann, laghdaíonn an airde i gcomhréir leis an ábhar; nuair a sháraíonn sé an uasteorainn, coinnítear spás don bharra scrolaithe go huathoibríoch.
- `[inner, sync, unmount]` a thabhairt ar ais: comhpháirt ábhair, feidhm chun an méid a athrú agus feidhm scriosta
- Má theastaíonn uait éisteacht le scrolú, suíomh nó athshocrú, bain úsáid as an aschur ainmnithe `scrollView(inner)` chun an fíor-nód scrolaithe a fháil.
