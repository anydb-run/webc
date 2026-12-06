# @webc.site/lynx

React 없이 [Lynx](https://lynxjs.org/) 하위 레벨 Element PAPI를 래핑하고, 듀얼 스레드 다국어 브리지 라이브러리입니다.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web)과 시그니처가 동일한 노드 원시를 제공하여, 동일 컴포넌트 코드를 프레임워크 런타임 레이어 없이 `main.lynx.bundle`으로 직접 컴파일할 수 있습니다.

## 사용법

데모는 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js)에서 가져왔습니다:

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// 크로스-플랫폼 카운터 뷰를 Lynx 페이지 루트 노드에 마운트
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

메인 스레드와 백그라운드 스레드 시작 시 각각 `mtsI18nBind`, `btsI18nBind`, `eventDispatch`를 연결하여 렌더링과 온디맨드 페칭을 수행합니다:

```js
globalThis.__webcEvent = eventDispatch
```

## 인터페이스

### 노드 및 이벤트 원시

기본 엔트리에서 Web 측과 시그니처가 동일한 원시 집합을 내보냅니다:

- 노드 생성: `$new`, `$div`, `$b`, `$btn`, `$span`, `$a`(`__CreateView` / `__CreateText` / `__CreateElement`에 매핑), `$img`(`__CreateImage`), `$scroll`(`__CreateScrollView`) 및 `$root()`
- 노드 업데이트: `$txt(el, text)`(내부적으로 `WeakMap`으로 `__CreateText`와 `__CreateRawText`를 관리하고 마이크로태스크 리프레시에 병합), `$cls`, `$toggle(el, cls, on)`(`WeakMap<Set>` 기반으로 클래스명 증분 추가/삭제하고 `__SetClasses`와 동기화, 부울 결과 반환), `$attr`, `$style`, `$add`, `$ins`, `$rm`
- 이벤트 메커니즘: `$on(el, evt, fn)`은 토큰과 콜백 집합을 기반으로 `__AddEvent`를 멀티플렉싱하며(`click`을 `tap`으로 매핑); `eventDispatch(token, evt_data)`는 전역 엔트리를 통해 전달되어 등록된 콜백을 트리거합니다
- 플레이스홀더 호환: `$esc()`는 no-op 언바인드 함수를 반환하여 비즈니스 로직에서 무조건적으로 호출할 수 있도록 합니다

### 페이지 라이프사이클 및 플러시

`@webc.site/lynx/page.js`에서 import:

- `pageInit(page)`: 페이지 루트 노드 `PAGE`와 `__GetElementUniqueID` 식별자를 기록합니다
- `renderFlagSet(flag)`: 첫 프레임 동기 렌더링 단계인지를 플래그로 표시하며, 이 기간에는 추가 마이크로태스크 플러시를 큐에 넣지 않습니다
- `flushSchedule()` / `flushNow()`: 마이크로태스크로 여러 DOM 원시 변경을 병합하여 `__FlushElementTree`를 일괄 호출합니다

### 듀얼 스레드 언어팩 브리지

`@webc.site/lynx/bridge.js`에서 import (상수명 `MSG_I18N_LOAD`, `MSG_I18N_DATA`는 `const.js`에 정의):

- `mtsI18nBind(onMessage, i18nApply)`：메인 스레드에서 `webc:i18n:data`를 리스닝하고, 언어 팩을 수신하면 런타임 캐시에 저장한 후 페이지 새로고침을 트리거합니다.
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`：백그라운드 스레드에서 `webc:i18n:load`를 리스닝하고, `lang_map`에 따라 해당 언어의 압축된 JSON 패키지를 요청하여 메인 스레드로 다시 전송합니다.

### clipWrite

`@webc.site/lynx/clip.js`에서 import하며, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`를 통해 호스트에 클립보드 내용을 기록합니다.

### scrollBind

`@webc.site/lynx/scroll.js`에서 import:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`：`scroll-view`의 스크롤 방향을 설정하고 시스템 스크롤바를 숨기며, `scroll` 및 `contentsizechanged` 이벤트를 리스닝하여 슬라이커의 위치와 투명도를 동기화하고 `[sync, unmount]`를 반환합니다.
