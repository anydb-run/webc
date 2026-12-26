# Comhpháirt chnaipe deilbhín cóipeála aonchliceála (le leid bholgáin agus athshocrú uathoibríoch)

Nuair a chuirtear an peannán thar an eilimint, taispeántar 「Cóipeáil」。Tar éis don téacs a scríobh ar an gclípeabórd, taispeántar 「Cóipeáilte」; nuair a dhiúltaíonn an brabhsálaí don scagairt, taispeántar 「Theip ar an gcóipeáil」。Athshocraítear an fógra go huathoibríoch tar éis dhá shoicind.

## Príomhphointí umhchlúite

Seol an fheidhm a fháil an téacs chuig `Copy(dom, textGet)`. Mar shampla, chun ábhar an bhosa ionchúir a chóipeáil, úsáid `Copy(dom, () => input.value)`; ní léitear an luach reatha ach nuair a chliceáiltear air. Ní gá é a athshuiteáil nuair a athraíonn an téacs. Nuair a fhágann tú an leathanach, glaoigh ar an bhfeidhm díshuiteála a thugtar ar ais.

## Sampla úsáide

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Cur síos ar na paraiméadair

- `dom`：nód ceangailte an sprioc
- `textGet()`：feidhm a léann an téacs le cóipeáil gach uair a chliceáiltear, agus ní mór doicéad a thabhairt ar ais
- Luach ar ais：feidhm ghlantacháin `unmount()` a scriosann imeachtaí, amadóir agus síntiús teanga
