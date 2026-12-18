# 다중 라운드 바이너리 포인트 선택 캡처

`@i18n.site/icode` 바이너리 인코딩 프로토콜 기반 클릭 인증 코드 컴포넌트로, `POST /captcha` 챌린지 가져오기, 해당 위치 실패 시 새로고침, 다국어 실시간 전환 및 FIFO 직렬 팝업 큐가 내장되어 있으며 `hix` 프레임워크 서버 측 인증 코드 미들웨어 및 `reqCap` 능동 검증에 대응합니다.

- 마운트：`Captcha(dom, onSubmit, opt_li?)`는 언마운트 함수를 반환합니다. `POST` 요청으로 `CAP_PATH`(기본값 `/captcha`)에 접근하여 `Challenge` 프레임을 가져옵니다. 클릭 완료 후 `(Seed, Vec<(u16, u16)>)`를 인코딩하여 `onSubmit(frame, signal)`을 호출：`Uint8Array` 반환 시 해당 위치에서 챌린지 새로고침, `false` 반환 시 챌린지 다시 가져오기, `true` 또는 `undefined` 반환 시 완료 상태로 진입하여 `CAP_DONE` 트리거
- 팝업：`captchaOpen(onSubmit, opt_li?)`는 글래스 팝업에서 인증 코드를 실행하고 `onSubmit`을 전달하며, 완료 시 `true` 반환, 팝업 닫기 또는 외부 `CAP_SIGNAL` 중단 시 `undefined` 반환
- 통합：`captchaSolver(opt_li?)`는 `[handler, abort]` FIFO 직렬 팝업 처리기를 반환합니다. `captchaSolve`는 기본 인스턴스로 `netConf([[NET_ON_CAPTCHA, captchaSolve]])`에 직접 전달할 수 있습니다. 여러 인증 코드 요청이 동시에 트리거되면 선착순으로 하나씩 팝업 표시. 큐에서 대기 중인 호출이 `AbortSignal`에 의해 중단되면 현재 팝업을 중단하지 않고 즉시 종료하며, 현재 활성 호출을 중단하거나 팝업을 닫으면 다음 대기 항목으로 전환
- 인코딩/디코딩：`js/codec.js`는 `@i18n.site/icode`를 재사용하여 `challengeDecode`와 `clickEncode`를 내보내며, 좌표는 숫자 배열로 직접 전달

## 옵션 상수（`[[키, 값], ...]`）

- `CAP_PATH`：챌린지 프레임을 가져오는 `POST` 경로 또는 주소, 기본값 `/captcha`
- `CAP_CHALLENGE`：선택적 바이너리 챌린지 프레임 `Uint8Array` 사전 로드, 파싱 실패 시 자동으로 `CAP_PATH`로 회귀
- `CAP_DOM`：선택적 팝업 마운트 컨테이너 노드
- `CAP_SIGNAL`：선택적 `AbortSignal`, 중단 시 팝업 닫기 및 진행 중인 요청 취소
- `CAP_DONE`：선택적 완료 콜백, 통과 상태 표시 종료 후 트리거
- `SOLVER_FN` / `SOLVER_ABORT`：`captchaSolver()` 반환 튜플 인덱스 상수
