# Miðstætt innprentað stigull fyrirsagnarhaus

Samsetning miðstæðrar stórrar fyrirsagnar og undirfyrirsagnar efst á síðunni, sem notar `background-clip: text` og Crisp innri skugga til að ná skýrri grafíkÁferð.

## Aðgengisatriðir

Eftir að festa er kallað á `init(title, brief?)` til að stilla heiti og undirheiti samstundis. Ef annarri rökinni er sleppt er undirheitið eytt. Þegar tungumáli er skipt er upprunalegur hnúturinn varðveittur og við eyðingu síðunnar er kallað á `unmount()`.

## Notkunardæmi

```js
const [init, unmount] = H1(host)
init('WebC', 'Mínímíst þvergagnakerfisvið')
```

## Stiklar og afturkallsgildi

- `dom`：Gistipunktur festingar
- `title`：Aðaltexti yfirskriftarinnar
- `brief`：Texti undirskriftarinnar
- Skilar `[init, unmount]`, sem er notað til að uppfæra efni og fjarlægja viðbótina
