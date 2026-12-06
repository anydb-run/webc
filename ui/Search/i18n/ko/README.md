# 전역 명령 패널 검색 컴포넌트

반투명 글래스 효과 원형 검색 버튼과 팝업 필터 패널을 함께 제공하며, `/` 및 `Cmd+K` 단축키, 키보드 상하 선택, 모바일 소프트 키보드 자동 레이아웃 조정을 지원합니다.

## 사용 예시

```js
const unmount = Search(
  nav_right,
  () => [['Copy', '원클릭 복사 컴포넌트', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## 파라미터 및 내보내기

- 기본 내보내기 `Search(dom, listGet, pop_dom, onPick)`：검색 버튼 및 전역 단축키를 마운트하고 `unmount()`를 반환
- 명명 내보내기 `searchOpen(pop_dom, listGet, onPick, onClose)`：검색 패널을 즉시 팝업하고 닫기 함수를 반환
- `listGet`：배열 또는 `[name, brief, href?]` 목록을 반환하는 동기/비동기 함수를 지원
