# 로컬 영속 키-값 읽기/쓰기

브라우저 `localStorage` 문자열 읽기/쓰기를 안전하게 캡슐화하여, SSR 또는 저장 권한이 없는 환경에도 호환됩니다.

## 사용 예시

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## 내보내기 인터페이스

- `storeRead(key)`: 문자열 키-값을 읽으며, 저장 환경이 없거나 값이 비어 있으면 빈 문자열을 반환
- `storeWrite(key, val)`: 문자열 키-값을 쓰며, `key`가 비어 있거나 환경이 지원하지 않으면 조용히 건너뜀
