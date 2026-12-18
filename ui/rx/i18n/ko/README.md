# 최소한 반응형 값 컨테이너 및 파생 구독

의존성이 없는 순수 함수 기반 반응형 시그널 컨테이너로, 상태 컨테이너, 파생 계산 및 부수 효과 바인딩을 제공합니다.

## 사용 예시

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## 내보내기 인터페이스

- `hook(replay = false)`：`Set` 기반의 모듈형 구독 버스 `[on, emit]`를 생성합니다. `replay`가 활성화된 경우, 이후 구독자는 가장 최근에 트리거된 파라미터를 즉시 받게 됩니다.
- `val(init)`：반응형 값을 생성하고 `[get, set, sub]`를 반환하며, 값이 변경되지 않으면 `Object.is`를 통해 자동으로 알림을 건너뛴다
- `calc(dep_li, fn)`：의존 신호 목록에 따라 파생 계산 값을 생성하고 `[get, unmount, sub]`를 반환한다
- `bind(src, fn)`：콜백을 즉시 한 번 실행하고 변경 사항을 구독하며, 구독 취소 함수를 반환한다
