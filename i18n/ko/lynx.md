# Lynx 크로스 플랫폼 디버깅 및 데스크톱 빌드 가이드

이 저장소는 React 미사용 Lynx Direct Element PAPI와 이중 스레드(MTS / BTS) 방식을 채택하여, 동일한 `ui/<Comp>/_.js`가 Web과 `main.lynx.bundle`을 동시에 산출하도록 합니다.

## 1. Web / Lynx 듀얼 엔드 실행 원리

- 렌더링 프리미티브 매핑([pkg/lynx/](../../pkg/lynx/) 참조):
  - `$div` / `$b` / `$span` / `$a` -> `__CreateView`
  - `$img` -> `__CreateImage`；`$scroll` -> `__CreateScrollView`
  - `$txt(el, str)`는 `WeakMap` 내에서 내부 `__CreateText` + `__CreateRawText` 노드를 유지하고 마이크로태스크 `__FlushElementTree`을 병합합니다
  - `$on(el, evt, fn)`는 `WeakMap` 기반 다중 리플렉싱으로 `__AddEvent`를 처리하여, 동일 이벤트에서 이전 콜백이 덮어쓰이는 것을 방지합니다
- 스타일 경계(`_.styl`):
  - 기본 클래스 셀렉터(`.Root`, `.Root > .Child`, `.Root.Active`)를 우선 사용
  - Lynx 활성화/상태 클래스(예: `.Pop.A`, `.Open`, `.Hide`)를 Web 전용 의사 클래스(`:hover`, `:focus-within`)와 동일한 쉼표 셀렉터 그룹에 병합하는 것을 금지하여, Lynx 템플릿 인코더가 전체 규칙 그룹을 삭제하지 않도록 합니다
  - 핵심 상호작용 및 레이아웃은 태그명 셀렉터, `:has()`, `::backdrop`, `::-webkit-scrollbar` 등의 Web 전용 특성에 의존하지 않습니다

## 2. 개발 디버깅 및 핫리로드 브리징

- 단일 컴포넌트 Web + Lynx 듀얼 엔드 디버깅 시작:

```sh
bun dev Copy --lynx
```

- 터미널에 로컬 및 LAN bundle 주소가 출력되며, 실기기 Lynx Explorer에서 QR 스캔 또는 직접 입력으로 미리보기할 수 있습니다:
  - `http://127.0.0.1:3001/main.lynx.bundle`
  - `http://<LAN_IP>:3001/main.lynx.bundle`
- 자동 리로드 채널 `/_webc_reload`:
  - [lynxReload.js](../../pkg/rsbuild/src/lynxReload.js)가 Lynx 개발 서비스에서 SSE 엔드포인트 `/_webc_reload`을 제공합니다
  - 증분 재빌드에서 오류가 없으면 `data: reload`를 브로드캐스트하고, [main.js](../../desktop/lynxtron/main.js)는 `WEBC_LYNX_URL`이 설정된 경우 자동으로 구독하여 페이지를 새로고침합니다

## 3. 4단계 테스트 및 헤드리스 회귀 체계

- 1단계(전 컴포넌트 Lynx PAPI 헤드리스 런타임): [lynx.components.test.js](../../test/lynx.components.test.js)는 `document`/`window`/`localStorage`를 비활성화한 환경에서 `@webc.site/lynx`를 매핑하여, 각 크로스 플랫폼 컴포넌트의 마운트, 이벤트 디스패치, MTS/BTS 크로스 스레드 언어 전환 및 언마운트 클리닝을 커버합니다.
- 2단계(전량 Lynx Bundle 및 셀렉터 게이팅): [lynx.components.test.js](../../test
- 3층(데스크톱 Lynxtron 렌더링 및 스크린샷): `desktop/lynxtron/`에서 `WEBC_LYNX_URL`을 설정하여 시작합니다. `WEBC_SHOT=<path>`와 `WEBC_SHOT_MS`를 함께 사용하면 첫 프레임 렌더링 후 자동으로 스크린샷을 찍고 종료되므로, 데스크톱 실제 엔진의 시각적 회귀 테스트에 유용합니다.
- 4층(실제 기기 Lynx Explorer): `bun dev <Comp> --lynx`와 `bun run build -- --target all`을 사용하여 실제 기기에서 제스처, 네이티브 스크롤 및 시스템 클립보드 상호작용을 검증합니다.
