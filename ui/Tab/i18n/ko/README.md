# 탭 전환 컴포넌트（무중단 오목한 모서리 및 영구 저장 지원）

크로스 플랫폼 탭 바 컴포넌트로, 순수 네비게이션 전환, 사용자 정의 탭 렌더링 및 콘텐츠 패널이 포함된 매끄러운 오목 모서리 탭 뷰를 지원합니다.

짧은 밑줄 탭 라인만 사용할 때는 [TabLine](https://webc.site/zh/ui/TabLine)을 사용하세요. 둘은 선택 상태와 키보드 조작을 공유합니다. 좌우 방향키로 순환 전환하며, `Home`과 `End` 키로 맨 처음 또는 맨 끝으로 이동합니다.

## 연동 요점

각 항목에는 최소한 값과 레이블을 제공해야 합니다. 사용자 지정 콘텐츠가 필요한 경우에만 `renderPanel(panel)`과 `labelRender(button)`을 전달하세요. `setVal(value)`는 값이 변경될 때 기본적으로 `onChange(value)`를 트리거하며, 인터페이스만 동기화하려면 `setVal(value, false)`를 사용하세요. 언마운트 시에는 `unmount()`를 호출하세요.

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
- 여섯 번째 파라미터 `lazy`의 기본값은 `false`입니다. `true`를 전달하면 각 패널이 처음 선택될 때만 `renderPanel`이 실행되며, 다른 패널로 전환했다가 다시 돌아와도 이미 입력된 내용이 유지됩니다. 비동기 로딩이 필요한 경우, 패널 콜백에서 [lazyMount](../lazyMount/)의 정리 함수를 직접 반환할 수 있습니다.
- `[setVal, setLabels, unmount]`를 반환합니다: 수동 전환 함수, 위치별로 탭 텍스트를 업데이트하는 함수 `setLabels([label, ...])` 및 정리 함수
