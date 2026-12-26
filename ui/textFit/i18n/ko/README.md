# 텍스트 글꼴 크기 자동 조정

오프스크린 캔버스로 측정하고 동적 계획법으로 줄바꿈을 처리하여, DOM 리플로우 없이 컨테이너 너비에 가장 균형 있게 맞는 글꼴 크기를 자동으로 계산합니다.

## 연동 요점

기본 내보내기 `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`。`[sync, stop]`를 반환합니다。`prop`을 전달하면 지정된 CSS 변수(예: `'--hero-size'`)에 쓰고, 생략하면 `fontSize`에 직접 씁니다。

컴포넌트가 마운트되면 즉시 한 번 계산하고, `dom/resize.js`의 `watchLayout`을 재사용하여 `ResizeObserver`、`document.fonts.ready`、`loadingdone`를 동시에 감시한다; 텍스트 또는 언어가 변경되면 `sync()`를 호출해 갱신한다. 내용이 비어 있거나 컨테이너 폭이 `0`이면 업데이트를 건너뛴다. `stop()`을 호출하면 감시를 해제하고 작성된 인라인 스타일 또는 변수를 제거한다.

순수 알고리즘 진입점 `ui/textFit/fit.js`는 DOM에 의존하지 않으므로, 별도로 가져와 테스트 또는 빌드 시 재사용할 수 있습니다。

## 사용 예시

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// 텍스트 내용이 변경된 후 수동으로 트리거
sync()
// 언마운트 시 정리
stop()
```

## 파라미터 및 반환값

- `el`: 글꼴 크기 자동 조정이 필요한 텍스트 요소
- `min_size = 16`: 최소 글꼴 크기(px)
- `max_size = 26`: 최대 글꼴 크기(px)
- `prop = ''`: 대상 CSS 변수 이름, 빈 값이면 `el.style.fontSize`에 씁니다
- `max_lines = 4`: 허용되는 최대 줄 수
- 반환값 `[sync, stop]`: 수동 재계산 함수와 멱등 정리 함수
