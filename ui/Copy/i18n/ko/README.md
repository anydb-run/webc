# 원클릭 복사 버튼 컴포넌트(성공 상태 안내 및 자동 초기화 포함)

크로스 플랫폼 복사 컨트롤로, Web과 Lynx에서 동일한 함수형 프리미티브 세트를 통해 실행됩니다.

## 사용 예시

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## 매개변수 설명

- `dom`：마운트할 대상 노드
- `textGet`：복사를 클릭할 때 복사할 텍스트를 읽어 오는 함수 `() => string`
- 반환값：이벤트와 언어 구독을 해제하는 `unmount()` 정리 함수
