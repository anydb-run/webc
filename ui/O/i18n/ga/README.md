# Fotheideal rannóige an chiorcail ghuirm

Teideal caibidle éadrom le marcóir ciorcail fholaimh ghorm `#0071e3`, ag tacú le sliotán rialtán breise a chur ar an taobh deas.

## Príomhphointí nascachta

Ní gá ach `O(dom, title)` a sheoladh chun teideal fo-alt a ghiniúint. Nuair a bhíonn gá le cnaipe oibríochta a chur ar an taobh deas, soláthraigh `rightRender(extra)`; tabhair an fheidhm dí-nascaithe imeachta ar ais mar fhilleadh don chomhpháirt teidil chun í a ghlanadh. Nuair a úsáidtear `setTitle(text)` chun an teideal a nuashonrú, coinnítear an t-ábhar ar an taobh deas.

## Sampla úsáide

```js
const [setTitle, unmount] = O(section_el, 'Doiciméadú comhpháirte')
```

## Paraiméadair agus luachanna ar ais

- `dom`：an nód óstach chun nascadh
- `title`：téacs an teidil
- `rightRender(extra)`：feidhm rindreála roghnach don sliotán ar dheas; féadfaidh sí feidhm ghlantacháin a thabhairt ar ais
- `[setTitle, unmount]` a thabhairt ar ais：an fheidhm chun an teideal a nuashonrú agus an fheidhm ghlantacháin dífheistithe
