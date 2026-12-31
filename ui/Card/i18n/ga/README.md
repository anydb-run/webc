# Cártaí gloine mhuaill gan uilleach agus liostaí

Cártaí naisc/nghníomhaíochta le teaglama gloine leaththréshoilseach agus liostaí gréasáin intomhaiste; ar fhorleabaithe nochtar saighead bheag ar dheis agus tacaítear le soilsiú staid ghníomhaithe.

## Príomhphointí nascailte

Agus `Card(dom)` á ghlaoch chun é a nascadh, agus ansin `init(item_li, index?)` á úsáid chun nasc gnáth a thaispeáint, is é an brabhsálaí a dhéanann an t-aistriú. Nuair a sheoltar `onPick(item, index)`, athraítear an mír roghnaithe ar dtús agus seoltar an bhunchomhad agus an t-innéacs chuig an gcúlghlao, ionas gur féidir leis an aip an nascleanúint a láimhseáil. Úsáid `setActive(-1)` chun an soilsiú a ghlanadh, agus glaoigh ar `unmount()` sula n-imbheirtear an leathanach.

## Sampla úsáide

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Comhpháirt chóipeála le clice amháin', '/Copy']], 0)
```

## Paraiméadair agus aschur

- Tugann `Card(dom, onPick?)` ar ais `[init, setActive, unmount]`. Is é `[name, brief, href?]` é gach mír. Nuair a bhíonn an t-innéacs toskaithe ag `init`, coinnítear an suíomh roghnaithe atá fós bailí.
- Aschur ainmnithe `cardOne(dom, name, brief, href, onTap)`: nas cáirt aonair agus tugann sé ar ais `unmount()`
- `.Card > .Name` — Leagan amach straeach cothrománach a cheadaíonn línte a bhriseadh, chun lipéid stáit a thaispeáint taobh le taobh in aice le teideal.
- `.Card.Draft`：An leagan stáit-dhréacht; úsáideann foirmle bheag dhúbhailte i ndath ambrán le cúlra glásach teann te, chun einnreacha neamhphribhlíodaithe a idirdhealú i modh forbartha.
