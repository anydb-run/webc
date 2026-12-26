# 시ーム리스 무광 유리 카드 및 목록

반투명 유리 질감의 링크/작업 카드와 반응형 그리드 목록으로, 호버 시 우측에 가는 화살표가 나타나며 활성화 상태 하이라이트를 지원합니다.

## 연동 핵심 사항

`Card(dom)`을 호출하여 마운트한 후, `init(item_li, index?)`로 일반 링크를 표시하면 브라우저가 전환을 담당합니다. `onPick(item, index)`를 전달하면 클릭 시 먼저 선택 항목을 전환한 다음, 원본 항목과 인덱스를 콜백에 전달하여 애플리케이션이 탐색을 처리합니다. `setActive(-1)`로 하이라이트를 지우고, 페이지를 나갈 때 `unmount()`를 호출합니다.

## 사용 예시

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', '원클릭 복사 컴포넌트', '/Copy']], 0)
```

## 파라미터 및 내보내기

- `Card(dom, onPick?)`는 `[init, setActive, unmount]`를 반환합니다. 각 항목은 `[name, brief, href?]` 형식입니다. `init`에서 인덱스를 생략하면 유효한 선택 위치가 유지됩니다.
- 명명 내보내기 `cardOne(dom, name, brief, href, onTap)`: 단일 카드를 마운트하고 `unmount()` 반환
- `.Card > .Name`은 가로 플렉스 레이아웃을 적용하고 줄바꿈을 허용하여, 제목 옆에 상태 라벨을 나란히 배치할 수 있도록 합니다
- `.Card.Draft`: 초안 상태 변형으로, 점선 앰버색 얇은 테두리와 연한 따뜻한 글래스 배경색을 사용해 개발 모드에서 미게시 항목을 구분합니다
