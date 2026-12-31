# Nënkrye seksioni me unazë blu

Titull i lehtë seksioni i shënuar me unazë të zbrazët blu `#0071e3`, që mbështet bashkëngjitjen e një sloti shtesë kontrolli në anën e djathtë.

## Pika kryesore të integrimit

Mjafton të kaloni vetëm `O(dom, title)` për të gjeneruar titullin e nënseksionit. Nëse duhen butona veprimi në anën e djathtë, ofroni `rightRender(extra)`; funksioni që shkëput ngjarjet kthehet si vlerë kthimore që komponenti i titullit ta përdorë për pastrim. `setTitle(text)` përditëson titullin duke ruajtur përmbajtjen e anës së djathtë.

## Shembull përdorimi

```js
const [setTitle, unmount] = O(section_el, 'Dokumentacioni i komponentit')
```

## Parametrat dhe kthimet

- `dom`: nyja pritëse e bashkëngjitjes
- `title`: teksti i titullit
- `rightRender(extra)`: funksion opsional për renderimin e slotit të djathtë, mund të kthejë funksion pastrimi
- Kthen `[setTitle, unmount]`: funksion përditësimi titulli dhe funksion pastrimi çmontimi
