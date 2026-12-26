# 아이콘과 동기화되는 입체 로고 텍스트

메인 아이콘과 WebGPU 장치, 포인터 입력 및 프레임 루프를 공유합니다. 워드마크와 소개는 동기화되어 붓자국 단위로 선을 그리며, 먼저 2D 밑그림에 대각선을 펼칩니다. 밑그림은 제자리에 남고, 중간 패드와 더 높은 상층 3D 프레임워크가 빈 골격으로 들어올려진 뒤 시차를 두고 천천히 액체를 주입합니다. 실체가 제자리로 돌아오면 밑그림이 페이드아웃됩니다. 어떤 줄에든 호버하거나 탭하면 두 줄의 동일한 위치가 함께 일렁이고, 아이콘이 이에 맞춰 기울어집니다.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

부모 컨테이너에 `--hero-aspect`(뷰박스 가로세로비)만 설정합니다. 워드마크 SVG 소스는 `?raw`를 통해 JS에서 가져오고, 색상과 선 폭은 `theme` 파라미터로 전달하며, 더 이상 `--hero-word`를 사용하지 않습니다. 제목 및 소개 레이아웃은 [Hero](../../../Hero/i18n/zh/README.md)를 참조하세요.

- SVG 글리프 요구사항: 모든 글자를 좌에서 우로 단일 경로에 통합하고, 글자 빈 공간은 외곽선 바로 안쪽에 두며, 절대 좌표 `M/L/H/V/Q/Z`만 사용하여 경로를 닫고, 수평 범위가 겹치지 않도록 합니다. 0%, 55%, 100% 3색 세로 그라데이션을 사용하며, 첫 번째 `<use>`에서는 `y`로 압출 두께와 측벽 색상을 지정하고, 두 번째는 글자 면을 그립니다. 색상 모두 6자리 16진법을 사용합니다.
- 동기화 함수 `track(out, pose)`: [글자 마크 파라미터](../../../wgpu/draft/letter.js)에서 정의된 오프셋을 기록하고, [3D 개요](../../../Text3d/i18n/zh/README.md) 진행률(0~1)을 반환합니다.
- [성형 진행률](../../js/form.js)은 기본적으로 `form(out, t)`를 호출하며, 여기서 `t`는 0에서 1까지의 총 진행률입니다. 아이콘 조립 또는 분해에 따라야 할 때는 [조립 함수](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)`와 `assembly(out, time, paper, face, written = 1)`를 호출합니다. `assembly`은 `FORM`을 반환하며, 이를 개요에 직접 전달하면 동기화 작성이 가능합니다. `written`은 작성 완료 시점을 지정합니다.
- `HATCH`는 밑그림 사선 진행률을, `GAP`와 `SPACER`는 중간층 스페이서 간격과 유체 주입을, `FRAME`은 사선 없는 상층의 중공 프레임 두께를, `FILL`은 메인 액면을, `LAYER`는 글자 표면과 밑그림 간 거리를 제어합니다. [투영 파라미터](../../js/projection.js)의 `CLEARANCE`는 메인 타이틀의 부유 높이만 증가시키며, 단위는 글자 높이입니다.
- `SWEEP`은 접면 전파를 제어합니다. `PULL`, `DUST`, `CLOCK`은 아이콘에 가까운 쪽의 힘과 입자를 제어하며, 정지 시 0으로 되돌아갑니다.
- 워드마크와 3D 소개는 병렬 초기화를 지원하며, 파라미터가 안정되면 제출을 중지합니다. 동적 효과를 끄거나 뷰포트에서 벗어나거나 장치가 손실되면 숨겨진 글리프와 전체 소개로 복원합니다.
