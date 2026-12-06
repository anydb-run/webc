# 키보드 입력 상태 판단 및 접근성 트리거

편집 가능한 입력 요소 판단 및 Enter / Space 키보드 활성화 바인딩을 제공하여, 사용자 정의 버튼과 전역 단축키에서 사용할 수 있습니다.

## 사용 예시

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## 내보내기 인터페이스

- `isEditable(el)`：노드가 `INPUT`, `TEXTAREA`, `SELECT` 또는 편집 가능한 영역인지 판단합니다
- `onKeyTap(el, fn)`：네이티브가 아닌 버튼 노드에 `Enter` 및 `Space` 키 트리거를 바인딩하고 언바인딩 함수를 반환합니다
