# @webc.site/rx

함수형 컴포넌트를 위한 경량 반응형 원시 라이브러리이며, 클래스 인스턴스가 아닌 배열 반환 기반입니다.

가변 상태 컨테이너 `val`, 다중 소스 유도 값 `calc`, 부작용 바인딩 `bind`를 제공하며 전체 패키지는 30줄에 불과하고 외부 의존성이 없습니다.

## 사용

데모 출처: [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js)

```js
import { bind, calc, val } from '@webc.site/rx'

// 반응형 값 [읽기 함수, 쓰기 함수, 구독 함수] 및 유도 계산 값 생성
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// 소스 상태 업데이트 시 유도 재계산 및 바인딩 콜백 자동 트리거
countSet(3)

// 부작용 바인딩 및 유도 리스너 정리
unBind()
stopCalc()
```

## 인터페이스

### val

`val(init)` 상태 컨테이너 생성, 3-튜플 `[get, set, sub]` 반환:

- `get()`: 현재 상태 값 읽기
- `set(next)`: `Object.is` 비교로 중복 제거. 값 변경 시 모든 구독자에게 알림하고 새 값 반환
- `sub(fn)`: 변경 콜백 `fn(cur)` 등록, 구독 취소 함수 `() => boolean` 반환

### calc

`calc(dep_li, fn)` 의존 소스 배열 기반 읽기 전용 반응형 값 유도, 3-튜플 `[get, stop, sub]` 반환:

- `dep_li`: 의존 상태 목록, 각 항목은 `[get, ..., sub]` 형식의 반응형 소스
- `fn(...values)`: 각 의존의 현재 값을 받아 유도 결과를 계산하는 순수 함수
- `stop()`: 모든 상위 의존에 대한 구독 일괄 취소, 컴포넌트 언마운트 시 호출 가능

### bind

`bind(src, fn)` 즉시 현재 값으로 `fn(src[0]())` 1회 호출, 이후 변경 사항 구독.

구독 취소 함수를 반환하며, 컴포넌트 `unmount()` 정리 흐름과 직접 조합 가능.
