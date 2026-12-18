# Fotheideal rannóige an chiorcail ghuirm

Teideal caibidle éadrom le marcóir ciorcail fholaimh ghorm `#0071e3`, ag tacú le sliotán rialtán breise a chur ar an taobh deas.

## Sampla úsáide

```js
const [setTitle, unmount] = O(section_el, 'Doiciméadú comhpháirte')
```

## Paraiméadair agus luachanna ar ais

- `dom`：an nód óstach chun nascadh
- `title`：téacs an teidil
- `rightRender(extra)`：feidhm rindreála roghnach don sliotán ar dheas; féadfaidh sí feidhm ghlantacháin a thabhairt ar ais
- `[setTitle, unmount]` a thabhairt ar ais：an fheidhm chun an teideal a nuashonrú agus an fheidhm ghlantacháin dífheistithe
