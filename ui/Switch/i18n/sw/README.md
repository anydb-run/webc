# Badilisha mpangilio mmoja

Bofya maandishi, bofya swichi, au weka kitu kwenye kituo kisha bonyeza nafasi ili kubadilisha. Swichi hutumia kisanduku cha chaguo cha asili, na inaunga mkono utumaji wa fomu, urejeshaji, na matumizi ya kibodi.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Picha ya wasifu iliyopo')
```

- `Switch(dom, checked, onChange)` huwa imezimwa kiasili. Mtumiaji anapobadilisha, inaita `onChange(checked)` ya hiari, huku ikipitisha thamani ya ki-boolean.
- `init(text)` huweka lebo inayoonekana na jina la kusomwa na programu za kusoma skrini. Unaweza kuuita tena unapobadilisha lugha, huku hali ya swichi ikibaki bila kubadilika.
- Tumia `input.checked` kusoma au kuweka hali. Kuweka thamani kupitia msimbo hakuiti kauli ya kurudisha. Kuweka `input.disabled = true` kunaweza kuzuia swichi kwa muda.
- Ita `unmount()` kuondoa kipande na masikilizi ya matukio.
