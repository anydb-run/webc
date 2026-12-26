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

- `hook(replay = false)`는 `[on, emit]`을 반환합니다. 동일한 콜백을 중복 구독할 경우 한 번만 등록됩니다. `replay`를 활성화하면 새로운 구독자가 가장 최근에 트리거된 매개변수를 즉시 받게 됩니다
- `val(init)`：반응형 값을 생성하고 `[get, set, sub]`를 반환하며, 값이 변경되지 않으면 `Object.is`를 통해 자동으로 알림을 건너뛴다
- `calc(dep_li, fn)`：의존 신호 목록에 따라 파생 계산 값을 생성하고 `[get, unmount, sub]`를 반환한다
- `bind(src, fn)`：콜백을 즉시 한 번 실행하고 변경 사항을 구독하며, 구독 취소 함수를 반환한다

## 선택적 콜백의 등록 및 해제

`setter(apply)`는 한 옵션이나 함께 교체되는 콜백 그룹에 대한 등록 함수를 생성합니다. 예를 들어 `let onError`와 `const setOnError = setter((fn) => (onError = fn))`가 있습니다. `setOnError(fn)`을 호출하면 이번 등록에 대한 해제 함수를 반환합니다. 동일한 함수를 반복 설정하더라도 이전 해제 함수가 새 등록을 제거하지는 않습니다. `setOnError(null)`로 콜백을 비웁니다. 여러 매개변수를 등록할 경우 `apply`는 원래 순서대로 모든 매개변수를 받으며, 해제 시에는 전체 그룹이 비워집니다.

## 단일 호출 옵션

`optionsNew(define, defaults)`는 호출마다 독립적인 옵션을 생성합니다. `define(update)`는 이름이 지정된 설정 메서드 그룹을 반환하며, `update`는 현재 인스턴스를 업데이트하고 해당 인스턴스를 반환합니다. 사용법은 [Markdown 렌더링](https://webc.site/zh/ui/markdown)을 참조하세요.

## 탭 간 브로드캐스트

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)`은 브라우저 기본 `BroadcastChannel`을 사용합니다. `post(data)`는 동일한 출처와 동일한 이름의 채널에 있는 다른 인스턴스로 메시지를 전송합니다. 해당 인스턴스는 자신이 전송한 메시지를 수신하지 않습니다. `on(fn)`은 연결 해제 함수를 반환하며, `close()`는 채널을 닫습니다.
