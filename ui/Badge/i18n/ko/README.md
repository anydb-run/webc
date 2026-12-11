# 카운트 배지 및 상태 필 스타일

순수 스타일의 미니멀 필 배지（`.Badge`）, 기본적으로 등폭 숫자 타이포그래피를 적용하며, 기본/주색/성공/경고의 의미론적 변형을 내장합니다.

## 사용 예시

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## 스타일 클래스 설명

- `.Badge`：기본 회색 둥근 모서리 카운트 필, `tabular-nums` 등폭 숫자 활성화
- `.Badge.Main`：주 파란색 반투명 상태 라벨
- `.Badge.Ok`：녹색 반투명 긍정 라벨
- `.Badge.Err`：빨간색 반투명 경고 라벨
