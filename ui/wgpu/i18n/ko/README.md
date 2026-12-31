# 경량 WebGPU 런타임 원시

WebC 3D 에셋용 경량 WebGPU 런타임 원시. 순수 JS 모듈로, 스타일·데모 없이 파일 단위 직접 임포트 및 트레셰이킹 최적화 지원. 디렉토리는 역할별로 3계층으로 구분: 루트(코어 런타임), `geo/`(기하·경로), `draft/`(도면·팔레트·셰이더 스펜).

## 코어 런타임(루트 계층)

- `_.js`: `mount(host, init)`(어댑터·장치·장치 로스트·비동기 keep-alive·`onLeave` 세이프넷·멱등 언마운트 관리)와 `observe(host, onState)`(뷰포트 가시성·페이지 숨김·확대 축소·모션 감소 통합 관찰)를 내보냅니다
- `scope.js`: LIFO 리소스 스코프 팩토리를 내보내며, `[own, slot, dispose, guard]`를 반환하고 비동기 초기화 실패 롤백·가변 단일 리소스 슬롯 교체 해제·언마운트 후 신규 리소스 즉시 폐기를 통합 처리합니다
- `loop.js`: 구동 루프와 `READY`, `SKIP`, `STOP`, `NEXT` 상수를 내보내며, `requestAnimationFrame`·휴면 타이머 재개·모션 감소 일시정지(`pause_reduced`로 명시적 해제 가능)·레디 상태 전환을 통합 관리합니다
- `point.js`: `pointHost`, `pointDoc`, `ndcOf`, `pointNdc`를 내보내며, `dom/point.js` 기반 전역 포인터 이벤트 재사용으로 매 프레임 단일 레이아웃 읽기로 병합, 포커스 로스트·이탈·뷰포트 변화 리셋을 통합 처리합니다
- `gpu.js`：`SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`（바이트 수 전달 시 할당만, 데이터 전달 시 동시 업로드）, `frameMake`（바인딩 0의 uniform 공유 및 단일 제출）, `attachMake`, `textureMake`（업로드 실패 시 텍스처 자동 폐기）, `canvasRelease`（임시 2D 캔버스 영 초기화로 WebKit 제시기 회수 유도）, `pixelScale`, `dirtySync`, `canvasSize` 및 `contextInit` 내보내기
- `pipeline.js`：`ADDITIVE`, `solidPipeline`（다중 샘플링 깊이 파이프라인）, `flatPipeline`（버퍼 없는 단일 샘플링 플랫 파이프라인） 및 `quadPipeline`（단일 샘플링 파티클/풀스크린 삼각 스트립 파이프라인, 불투명 출력 시 false 전달로 블렌딩 비활성화） 내보내기
- `solid.js`: 단일 인덱스 메시(단일 `GPUBuffer`로 병합) 및 단일 유니폼 블록의 멀티샘플링 렌더 패스를 캡슐화하며, 내부적으로 `scope.js`를 통해 초기화 롤백·멱등 해제를 보장하고 `[draw, stop, drop]`를 반환합니다
- `target.js`：순수 2D 캔버스는 `flatTarget` 사용, 깊이 첨부 미할당. 3D 캔버스는 재사용 가능한 색상 및 깊이 첨부 관리, 단일 샘플링 시 캔버스에 직접 쓰기, 깊이 첨부만 할당, 플랫 단계 진입 또는 크기 변경 시 자동 해제 및 재구성, 할당 실패 시 생성된 첨부 자동 롤백
- 노드 오프스크린 및 페이지 언로드 결합 관찰자 `onDetach`, `onLeave`는 [dom](../../../dom/i18n/zh/README.md)의 `detach.js` 참조

## 기하·경로(`geo/`)

- `geo/strip.js`: 퇴화 삼각형으로 삼각 스트립을 조립하여, Safari가 `0xffff`에서 인덱스 재시작 시 전체 드로잉을 폐기하는 문제를 우회합니다
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans`, `extrudeRibs`를 내보내며, 3D 와이어프레임 오버레이에서 윤곽 스트로크·압출 연결선 재사용에 활용합니다
- `geo/pen.js`: 16×16 16진 브러시 순서 경로 투영 및 인접 획 겹침 구간 계산 `writingSpan(from, to)`를 내보냅니다

## 도면·셰이더 스펜(`draft/`)

- `draft/_.js`: 공유 도면 시간 `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, 공유 압출 곡선(`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), 액면 리플(`MENISCUS`), 서브픽셀 사선(`HATCH`), 얇은 스페이서 셰이딩(`SPACER`), 윤곽선(`PEN`), 분석 선분(`SEGMENT`), 십자 좌표축(`AXES`), 엔지니어링 그리드(`GRID`), 액면 채움(`LIQUID_FILL`), 접착 섀도(`CONTACT_SHADOW`) 및 핏 슬림 피니싱(`SEAM_FADE`)을 일괄 내보냅니다.
- `draft/stack.js`: 순수 계산 스택 압축 함수 `stackPress`를 내보내며, 상단부터 하단 순서로 `[lower, upper, cap, impact]` 순간격 및 감쇠 접촉 임팩트를 계산하여 3D 로고·텍스 압합 재사용에 활용합니다
- `draft/letter.js`: 유니글리프·입체 텍스트 매개변수 오프셋(`YAW`~`PALETTE`), `paramsMake()`, `wordTheme()`, `themeApply()` 및 웨이브·포커싱·스태거 상수를 통합합니다
- `draft/enamel.js`: 공유 글리프 셰이딩·단면선·레이징 WGSL 스펜을 내보내며, [입체 로고](../../../Word3d/i18n/zh/README.md) 및 [입체 텍스트](../../../Text3d/i18n/zh/README.md)에서 재사용합니다
- `draft/wgsl.js`: 공유 셰이더 스펜 `ROTATE`와 `BAND`를 내보냅니다
- 애니메이션 진행, 라디안 상수 및 팔로워 함수는 [ease](../../../ease/i18n/zh/README.md)를 참조하고, `../ease/_.js`에서 필요에 따라 가져옴
