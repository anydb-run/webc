# Stały pasek boczny, którego pozycja i wysokość dostosowują się do górnej nawigacji

Dodaj do paska bocznego klasę `.DocRail`, aby umieścić go obok treści głównej. Podczas przewijania strony pasek boczny pozostaje pod nawigacją, a gdy zawartość jest zbyt długa, można go przewijać niezależnie.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Dokumentacja nawigacji, spis treści artykułu oraz oś czasu bloga wykorzystują listę przewijaną [Scroll](https://webc.site/zh/ui/Scroll), dzięki czemu nagłówek i pasek filtrowania pozostają na górze. Gdy lista przekracza dostępną wysokość, przewijanie lub najechanie kursorem na obszar suwaka powoduje pojawienie się paska przewijania. Podczas przełączania artykułu bieżący element jest przewijany do widocznego obszaru.
- `--nav-top` określa pozycję przypięcia; domyślnie zarezerwowano 82 px.
- `--rail-gap` określa dolny margines; domyślnie zarezerwowano 20 px. Maksymalną wysokość wyznacza się, odjmując te dwie odległości od `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) i [Timeline](https://webc.site/zh/ui/Timeline) już zawierają style paska bocznego. Układy wielokolumnowe można łączyć z [DocGrid](https://webc.site/zh/ui/DocGrid).
