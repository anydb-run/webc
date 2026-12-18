# 탭 전환 컴포넌트（무중단 오목한 모서리 및 영구 저장 지원）

크로스 플랫폼 탭 바 컴포넌트로, 순수 네비게이션 전환, 사용자 정의 탭 렌더링 및 콘텐츠 패널이 포함된 매끄러운 오목 모서리 탭 뷰를 지원합니다.

## 사용 예시

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## 파라미터 및 반환값

- `dom`：마운트할 호스트 노드
- `item_li`: 탭 구성 배열 `[[val, label, renderPanel?, labelRender?], ...]`이며, `label`은 문자열로 고정되고 `labelRender(btn)`은 버튼 내부에 사용자 정의 콘텐츠를 마운트하는 데 사용됩니다
- `active_val`：기본 선택 항목 값
- `onChange(val)`：선택 항목 변경 콜백
- `store_key`：선택적 `localStorage` 영속성 키 이름
- `[setVal, setLabels, unmount]`를 반환합니다: 수동 전환 함수, 위치별로 탭 텍스트를 업데이트하는 함수 `setLabels([label, ...])` 및 정리 함수
