# 공식 홈페이지 3D 로고

플레인 아웃라인 스트로킹, 사선 단면, 세라믹 클레이드 리퀴드 컬러링, 3D 와이어프레임 스트레칭, 메인 페이스 리퀴드 컬러링, 그리고 이후의 슬릿 플라이인, 리바운트 호버, 클릭 리플레이를 지원하는 3D 로고입니다. [Stage3d](../../../Stage3d/i18n/zh/README.md)를 통해 정적 이미지와 캔버스 간 전환을 수행하고, [wgpu](../../../wgpu/i18n/zh/README.md) 기반으로 WebGPU 렌더링을 구동하며, 디바이스가 사용 불가하거나 모션 감소가 활성화된 경우 내장 SVG를 표시합니다.

컨테이너에 `Stage3d`와 `Logo3d`를 동시에 선언하고, 캔버스를 첫 번째 자식으로 배치하며 스타일로 컨테이너 폭을 지정합니다. 폴백 SVG는 JS `import`를 통해 [Stage3d](../../../Stage3d/i18n/zh/README.md)에 전달하며, 동적 효과 축소, WebGPU 사용 불가 또는 오류 발생 시에만 마운트합니다.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// 선택 사항: 입체 워드마크 동기 구동
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`：`host`는 캔버스를 포함하는 컨테이너이며, `companion`은 선택 가능한 동반 컴포넌트(예: [입체 워드마크](../../../Word3d/i18n/zh/README.md))입니다.
- 로고를 동기적으로 전달하면, 메인 타이틀과 소개 문구가 동시에 쓰기 시작하며 아웃라인 기준선이 쓰기에 따라 길어집니다. 밑그림이 원위치에 사선을 깔고, 이후 상대적으로 낮은 중간 패드와 더 높은 무사선 아웃라인 상단 스캐폴드를 들어올린 뒤 시차를 두고 액체를 주입하여 밑그림으로 되돌립니다. 아이콘을 클릭하면 재생됩니다. 텍스트 총 소요 시간은 [애니메이션 타임라인](../../js/timing.js)의 `TITLE_DRAW`에서 조정하며, 아이콘 진입 속도는 변경되지 않습니다.
- 멱등 언마운트 함수 `unmount()`를 반환하며, 호출 후 루프를 중단하고 포인터를 언바운드한 뒤 GPU 리소스를 해제합니다.
