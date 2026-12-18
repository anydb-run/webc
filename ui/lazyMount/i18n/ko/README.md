# 비동기 모듈 마운트 및 재시도 로더

순수 JS 비동기 샌드박스 마운팅 도구로, 마운팅 중에는 순수 CSS [Load](../Load/) 로딩 애니메이션을 자동으로 표시하고 동적 `import()`의 경합 취소, 오류 캡처 및 클릭 재시도 버튼 렌더링을 처리하며, 언마운트 시 하위 모듈의 생명 주기를 자동으로 정리합니다.

## 사용 예시

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => '로딩 실패, 클릭하여 재시도'
)
```

## 매개변수 및 반환값

- `host`: 마운트 컨테이너 노드
- `loader`: Promise를 반환하는 모듈 로딩 함수 `() => import(...)`이며, 기본 내보내기로 `(dom) => unmount`를 제공해야 합니다.
- `onReady`: 선택적 완료 콜백(성공적으로 마운트되거나 재시도 버튼이 렌더링된 후 트리거됨)
- `errTextGet`: 선택적 오류 메시지 읽기 함수 `() => string`
- 정리 함수 `unmount()`를 반환하며, 미완료 로딩을 취소하고 이미 마운트된 하위 뷰를 언마운트합니다.
