# 탭 전환 컴포넌트（선택적 패널 및 로컬 영속성 지원）

크로스 플랫폼 탭 바 컴포넌트로, 순수 탐색 탭 전환 및 콘텐츠 패널이 포함된 탭 뷰를 지원합니다.

## 사용 예시

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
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
- `item_li`：탭 설정 배열 `[[val, label, renderPanel?], ...]`, 여기서 `label`은 문자열 또는 함수를 지원함
- `active_val`：기본 선택 항목 값
- `onChange(val)`：선택 항목 변경 콜백
- `store_key`：선택적 `localStorage` 영속성 키 이름
- 반환값 `[setVal, unmount]`：수동 전환 함수 및 정리 함수
