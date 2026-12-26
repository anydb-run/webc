# 스택형 경량 메시지 알림 바(일반 및 오류 상태 지원)

화면 우측 상단에 수동으로 닫거나 자동으로 사라지는 메시지 플로팅 바를 중첩하여 표시합니다.

## 연결 요점

텍스트 한 줄은 `toast(msg)` 또는 `toastErr(msg)`로 표시합니다. 내장 작업이 필요할 때는 `toastRender(render)`를 사용하며, `render(body, close)`는 정리 함수를 반환할 수 있습니다. 지속되는 알림은 타임아웃을 0으로 설정하고, 반환된 닫기 함수를 저장해 두었다가 작업이 끝날 때 호출합니다.

## 사용 예시

```js
toast('변경 사항이 저장되었습니다', 3)
toastRender((body, close) => {
  body.textContent = '사용자 지정 내용'
  close()
})
toastErr('네트워크 요청 실패')
```

## 매개변수 및 내보내기

- `toast(msg, timeout_s = 5, dom = null)`：일반 텍스트 알림 표시줄을 표시하고 `close()` 닫기 함수를 반환하며，`timeout_s = 0`일 경우 자동으로 닫히지 않음
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)`로 사용자 지정 내용을 표시하고 정리 함수를 반환
- `toastErr(msg, timeout_s = 5, dom = null)`：공통 하위 구현을 사용하며，빨간색 오류 스타일의 텍스트 알림 표시줄을 표시
- 기본 내보내기는 `toast`와 동일합니다
