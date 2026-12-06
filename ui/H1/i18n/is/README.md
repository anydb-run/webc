# Miðstætt yfirskriftarhaus með málmbirtugráðubreytingu

Samansetning af miðstæðri aðal- og undirskrift efst á síðu, með fíngerðri málmbirtugráðubreytingu og léttum leturgerðum í undirskrift.

## Notkunardæmi

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Mínímáls fjölgerðis þáttasal')
```

## Stiklar og afturkallsgildi

- `dom`：Gistipunktur festingar
- `title`：Aðaltexti yfirskriftarinnar
- `brief`：Texti undirskriftarinnar
- Afturkallar `[setTitle, setBrief, unmount]`：Föll til að uppfæra yfirskrift, uppfæra undirskrift og hreinsa eftir afnám
