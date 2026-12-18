# Arin birtual gainjartutako sarraila-barraren edukiontzia

Jatorrizko sarraila-barrak ezkutatu eta bi ardatzetan (bertikalean zein horizontalean) flotagarriko arrastatze-irristagailuak marraztu.

## Erabilera-adibidea

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametroak eta itzulketa-balioak

- `dom`：Kanpoko altuera edo zabalera finkatutako nodo ama
- `axis`：biratze- norabidea, `'v'` (bertikala) edo `'h'` (horizontal)
- `cls`：estilo-klasearen izena gehitu
- Itzuli `[inner, sync, unmount]`: edukiaren edukiontzia, neurriak berrikalkulatzeko funtzioa eta suntsitzeko funtzioa
