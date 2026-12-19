# 404 오류 페이지 컴포넌트

중앙에 배치된 404 안내와 리퀴드 글래스 스타일 유령 인터랙티브 컴포넌트로, 눈동자 추적·분노 레이저 발사·클릭 시 폭발 후 리스폰 이스터 에그를 포함하며 `setHref`와 `$i18n`을 통해 목표 주소와 언어를 그 자리에서 전환할 수 있습니다.

## 연동 핵심 사항

정적 사이트는 홈페이지 주소를 전달하기만 하면 됩니다. 단일 페이지 애플리케이션이 반환 작업을 제어해야 하는 경우 `onHome(href, event)`를 제공합니다. 언어를 전환한 후 `setHref(next)`를 호출하면 콜백에서 새 주소를 받을 수 있습니다. 오류 페이지를 나갈 때 `unmount()`를 호출합니다.

## 사용 예시

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## 파라미터 및 반환값

- `dom`：마운트 대상 컨테이너 요소
- `home_href`：홈으로 돌아가는 링크 주소, 기본값 `'/'`
- `onHome(href, event)`：선택 사항, 뒤로 가기 버튼 클릭을 가로채는 콜백（주로 PJAX 전환 시 사용）
- 반환값 `[setHref, unmount]`：`setHref(next_href)`는 뒤로 가기 버튼 링크를 업데이트하고, `unmount()`는 애니메이션 루프·레이저/캔버스 레이어를 정리한 뒤 컴포넌트를 제거
