# 지연 표시되는 상단 새로고침 진행률 표시줄(단일 인스턴스 멱등성 및 동시 호출 카운트 지원)

뷰포트 상단에 지연 표시되는 로딩 진행률 표시줄을 표시합니다. 기본 지연 시간은 200밀리초로, 빠른 요청으로 인한 깜박임을 방지하며 여러 번 동시 호출 시 자동으로 동일한 진행률 표시줄로 병합됩니다.

## 사용 예시

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## 매개변수 및 내보내기

- `barStart(delay_ms = 200, host = null)`: 로딩 카운트를 한 번 시작하고 멱등성 `done()` 종료 함수를 반환하며, `done()`을 반복 호출해도 안전합니다
- `barRun(fn, delay_ms = 200, host = null)`: 비동기 작업을 감싸 자동으로 진행률 표시줄을 시작/중지하고 작업 결과를 반환합니다
- `barDone(host)`: 지정된 호스트의 진행률 표시줄을 강제로 완료 및 제거합니다
- `delay_ms`: 지연 표시 시간(밀리초), `0`은 즉시 표시
- `host`: 마운트할 컨테이너 노드, 기본값은 `document.body`
- 기본 내보내기는 `barStart`와 동일
