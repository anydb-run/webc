# 전역 명령 패널 검색 컴포넌트

원형 마제랑 검색 버튼과 팝업 필터 패널을 결합하여 `/` 및 `Cmd+K` 단축키, 언어 전환 시 새로고침 없이 검색 데이터 소스를 자동으로 업데이트, 키보드 상하 선택 및 모바일 소프트 키보드 적응형 레이아웃을 지원합니다.

## 사용 예시

```js
// 방법 1: (lang) => 목록 로더를 전달하면, 언어 전환 시 새로고침 없이 데이터를 자동으로 업데이트합니다.
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// 방법 2: $i18n과 연동하여 최신 목록을 수동으로 푸시합니다(패널이 열려 있는 동안 즉시 적용됨).
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## 파라미터 및 내보내기

- 기본적으로 `Search(dom, source, pop_dom, onPick)`를 내보냅니다: 검색 버튼 및 전역 단축키를 마운트하고 `[setList, unmount]`를 반환합니다.
- 명명 내보내기 `searchOpen(pop_dom, source, onPick, onClose)`: 검색 패널을 즉시 팝업으로 열고 닫기 함수를 반환합니다.
- `source`: `[name, brief, href?]` 목록 배열 또는 `(lang) => list | Promise<list>` 동적 로딩 함수를 지원합니다.
