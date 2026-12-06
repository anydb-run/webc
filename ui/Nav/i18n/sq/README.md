# Shirit navigacioni transparent, i varur dhe i ngjitur në tavan

Shirit navigacioni transparent pa kornizë me vende sloti anësore, që mbështet fshehjen automatike gjatë rrëshqitjes poshtë të kontejnerit të rrëshqitjes dhe shfaqjen gjatë rrëshqitjes lart.

## Shembull përdorimi

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametrat dhe vlerat e kthyera

- `dom`: Nodhi pritëse për montim
- `scroll_view`: Kontejner opsional për monitorimin e rrëshqitjes; pas kalimit, aktivizohet fshehja gjatë rrëshqitjes poshtë dhe shfaqja gjatë rrëshqitjes lart
- Kthen `[left, right, unmount]`: Kontejnerët e vendeve sloti të majtë dhe të djathtë dhe funksioni pastrues i çmontimit
