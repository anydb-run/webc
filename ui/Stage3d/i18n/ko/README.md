# 3D 캔버스와 정적 폴백 이미지

기본적으로 WebGPU를 즉시 시작하며, 플레이스홀더 이미지를 렌더링하지 않고 시간 초과 대기도 설정하지 않습니다. 동적 효과 감소, WebGPU 미지원, 초기화 또는 렌더링 실패, 그리고 장치 손실의 경우에만 JS가 `<img class="StageFallback">`를 동적으로 마운트하고, 첫 번째 프레임이 복원되면 자동으로 제거됩니다.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: JS의 `import`를 통해 불러오는 정적 대체 SVG 주소입니다. CSS에서는 더 이상 `::before` 또는 `--stage-image`를 사용하지 않습니다.

- `poseMake()`: 이 인스턴스의 애니메이션 상태를 생성합니다.
- `render(device, canvas, pose)`: 비동기적으로 `[draw, stop, drop]`를 반환합니다. 프레임을 제출할 수 없는 경우 `draw(force, rect)`는 `false`를 반환하며, `drop()`은 정지기에 임시 렌더링 첨부물을 해제할 수 있습니다.
- `animate(host, pose, frame, hide, connect)`: 드라이버 루프와 입력을 바인딩하고 청결 함수를 반환합니다. `frame(force, rect, idle)`이 거짓 값을 반환하면 해당 프레임은 `SKIP`를 반환하고, 정지 프레임은 `STOP`을 반환합니다. `hide?.()`은 뷰포트를 벗날 때, 페이지를 숨길 때 또는 동적 효과를 줄일 때 동기 리셋에 사용됩니다.
- `companion`: 선택적 동반 캔버스(예: [입체 워드마크](../../../Word3d/i18n/zh/README.md))로, `(device, host, pose)`를 수신하고 `[sync, release, reset, connect, rest]`를 반환합니다(마지막 두 항목은 생략 가능). 동반 캔버스가 실패해도 주 애니메이션의 지속 실행에는 영향을 주지 않습니다.
- 최초 마운트 시 동적 효과가 감소된 상태라면 구성요소는 디바이스를 요청하지 않고, 동적 효과가 복구된 후 초기화합니다. 디바이스 사용 불가, 초기화 실패, 렌더링 예외 또는 디바이스 유실 시에는 정적 이미지를 유지하며 자동으로 재시도하지 않습니다.
- 멱등 언마운트 함수 `unmount()`를 반환하며, 비동기 초기화 중 언마운트하더라도 루프를 다시 시작하지 않습니다.

## 필요에 따라 씬 로드하기

홈 화면 뷰에서 `Stage3d/lazy.js`로부터 `lazyStage`를 임포트합니다. 렌더러, 메시, 셰이더 임포트를 씬 모듈에 넣고, 기본 내보내기는 컨테이너를 인자로 받아 언마운트 함수를 반환하는 마운트 함수로 구성합니다. 뷰에서는 정적 레이아웃 스타일을 미리 가져옵니다.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

브라우저가 WebGPU를 지원하지 않거나 사용자가 동적 효과 저하 모드를 활성화한 경우, 백업 이미지만 표시합니다. 동적 효과가 복구되면 씬 로드를 시작합니다. 임포트에 실패하면 백업 이미지를 유지하며, 언마운트 후에 완료된 임포트는 애니메이션을 시작하지 않습니다.
