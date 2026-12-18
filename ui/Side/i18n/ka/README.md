# Side გვერდითი ჩამოსაწევი პანელი

მინის მსგავსი, გასრიალებით გასაშლელი გვერდითი ჩამოსაწევი კომპონენტი, რომელშიც ჩაშენებულია `ui/Scroll` ვირტუალური სქროლინგი და ნიღბით დახურვა, Esc სწრაფი გასაღები და მობილურ მოწყობილობებზე სრიალის ჟესტით დახურვა.

## გამოყენება

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ჩამოსაწევის შინაარსი'
  item.onclick = close
  body.append(item)
})

side.open()
```

## პარამეტრები

- `dom`：ჩამოსაწევის კვანძის დამაგრების მშობელი კონტეინერი
- `render(body, close)`：შინაარსის გამოსახვის კოლბექი, შეიძლება დააბრუნოს გასაწმენდი ფუნქცია
- `side`：გასრიალების მიმართულება, შესაძლებელია `'left'` (ნაგულისხმევი), `'right'`, `'top'`, `'bottom'`
- `onClose`：დახურვისას გასაშვები კოლბექი

ბრუნდება `{ open, close, toggle, isOpen, body, sync, unmount }`.
