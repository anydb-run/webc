# Miðstætt innprentað stigull fyrirsagnarhaus

Samsetning miðstæðrar stórrar fyrirsagnar og undirfyrirsagnar efst á síðunni, sem notar `background-clip: text` og Crisp innri skugga til að ná skýrri grafíkÁferð.

## Notkunardæmi

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Mínímáls fjölgerðis þáttasal')
```

## Stiklar og afturkallsgildi

- `dom`：Gistipunktur festingar
- `title`：Aðaltexti yfirskriftarinnar
- `brief`：Texti undirskriftarinnar
- Afturkallar `[setTitle, setBrief, unmount]`：Föll til að uppfæra yfirskrift, uppfæra undirskrift og hreinsa eftir afnám
