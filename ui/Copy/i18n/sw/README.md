# Kigawo cha kitufe cha ikoni cha kunakili kwa kubonyeza mara moja (chenye elezi na kurekebisha yenyewe)

Unapopitilia kwenye, inaonyesha「Kunakiliwa」。Baada ya kuandikwa kwenye clipboard, inaonyesha「Imenakiliwa」, kivinjari kikipiga kukataa kuandika inaonyesha「Kunakili kumeshindwa」。Taarifa hurudi kwenye hali yake ya awali baada ya sekunde mbili.

## Mambo muhimu ya muunganisho

Pita funksi inayopata maandishi kwenye `Copy(dom, textGet)`. Kwa mfano, kunakili maudhui ya kisanduku cha kuingiza, tumia `Copy(dom, () => input.value)`, thamani ya sasa inasomwa unapobonyeza tu. Mabadiliko ya maandishi hayahitaji kufungwa upya. Unapotoka kwenye ukurasa, piga funksi ya kuondosha iliyoletwa.

## Mfano wa matumizi

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Maelezo ya vigezo

- `dom`：nodi lengwa ya kuunganisha
- `textGet()`：Fanksheni inayosoma maandishi yanayopaswa kunakiliwa kila mara unapobonyeza, lazima irudishe string
- Thamani ya kurudi: utendaji wa kusafisha `unmount()`, unaoharibu matukio, kizidishi na usajili wa lugha
