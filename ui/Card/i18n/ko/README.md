# 시ーム리스 무광 유리 카드 및 목록

반투명 유리 질감의 링크/작업 카드와 반응형 그리드 목록으로, 호버 시 우측에 가는 화살표가 나타나며 활성화 상태 하이라이트를 지원합니다.

## 사용 예시

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', '컴포넌트 원클릭 복사', '/Copy']],
  ([name]) => console.log(name)
)
```

## 파라미터 및 내보내기

- 기본 내보내기 `Card(dom, item_li, onPick)`: 카드 그리드를 마운트하고, 각 항목은 `[name, brief, href?]`이며, `[setList, setActive, unmount]`를 반환합니다
- 명명 내보내기 `cardOne(dom, name, brief, href, onTap)`: 단일 카드를 마운트하고 `unmount()` 반환
