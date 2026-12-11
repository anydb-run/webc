# Kontejneri për shfaqjen e kodit me ngjyrë të lehtë dhe kopjimi me një klikim

Blloqe kodi dhe kuti komandash me një rresht, me pamje xhami dhe gradient të lehtë, me buton kopjimi të integruar me ikonën `Copy`.

## Shembull përdorimi

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametrat dhe vlerat e kthyera

- `dom`：nyja pritëse ku montohet komponenti
- `textGet`：vargu i kodit ose funksioni që kthen një varg `() => string`
- `lang`：identifikuesi i gjuhës, i opsionalë
- `inline`：nëse aktivizohet moda kompakte me një rresht për komandat, vlera parazgjedhëse `false`
- Kthen `[setText, unmount]`：funksioni për përditësimin e përmbajtjes dhe funksioni pastrues për çmontimin
