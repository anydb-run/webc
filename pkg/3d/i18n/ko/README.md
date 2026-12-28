# @webc.site/3d

WebC 3D 자산을 위한 WGSL 압축기, Rspack 로더 및 WebGPU 검증 벤치마크 CLI 도구. 런타임 의존성 제로, 브라우저에서 디코딩 불필요.

컴포넌트 미리보기와 사이트 빌드에서 셰이더 압축 로직을 공유합니다. 미리보기 진입점은 메모리에서 생성되며 임시 스크립트를 작성하지 않습니다. 스크립트는 기본 내보내기 `import pack from '@webc.site/3d'`를 통해 압축기를 사용합니다.

## 설치 및 자동 압축

선택적 개발 의존성으로 설치:

```sh
bun i -D @webc.site/3d
```

프로젝트에 `@webc.site/3d`가 설치된 경우, `@webc.site/rsbuild`가 프로덕션 빌드 시 `@webc.site/3d/loader.js`를 자동으로 사용하여 모든 `*.wgsl.js` 파일을 압축합니다. 해당 패키지가 설치되지 않은 사이트에는 어떠한 영향도 없습니다.

## CLI

- `webc-3d mesh <자산 디렉터리...>`：생성된 인덱스, 세그먼트 경계 및 Safari 호환성을 검사하며 브라우저를 열지 않아도 됨
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: 셰이더 압축 후 raw / gzip / Brotli 크기와 압축비 출력
- `webc-3d check <shader.wgsl.js...>`：`--browser chrome|webkit|safari|both|all`로 브라우저 선택 (기본값 `chrome`, `both`는 헤드리스 `chrome` 및 오프스크린 `webkit`), 확장 상태와 압축 상태를 동시에 컴파일하고 오류 또는 경고가 있으면 0이 아닌 상태로 종료
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`：에셋 디렉터리 내 `bench.js`를 읽고 셰이더 크기, 초기화, CPU 및 WebGPU 소요 시간을 측정
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`：`bench.js`에 따라 각 단계별 스크린샷을 내보내고 `--diff` 지정 시 픽셀 오류 통계를 출력
- `webc-3d preview <assetDir> [-p 3200]`: 밝고 어두운 배경 전환 및 프레임 레이트 표시가 포함된 실시간 미리보기 서버 실행
- `webc-3d audit <target>`：빌드 디렉터리 또는 URL 검사; 기본적으로 헤드리스 `chrome` 사용, `--browser webkit`으로 macOS 오프스크린 WebKit 실행, `--browser both`로 헤드리스 듀얼 엔진 실행 가능; `--paths`로 페이지 지정, `--viewports`로 뷰포트 지정, `--wait`로 준비 완료 후 대기 밀리초 수 지정; 입체 타이틀이 있는 홈페이지는 스트로크 완료 후 글리프 대비도 검증 (URL 모드에서는 로딩 초기 오류 포착 불가)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check`로 구성 요소를 직접 검증하며, 사이트 빌드와 페이지 감사는 건너뜁니다. 애니메이션만 별도로 확인하려면 `webc-3d preview ui/Captcha3d`를 실행하고 화면을 클릭하면 다시 재생됩니다. 구성 요소의 `bench.js`는 `cssHeight`로 높이를 지정할 수 있고, `fixture()`로 Bun에서 샘플 바이트를 생성하며, 브라우저의 `poseMake(data)`가 해당 샘플을 수신합니다.
- `webc-3d verify <빌드 디렉터리> <에셋 디렉터리...> -o <출력 디렉터리>`：배포 전 메시, 셰이더, 벤치마크, 키프레임 및 실제 페이지 검사, 동일한 라운드에서 헤드리스 브라우저 또는 Safari 자동화 창 1개를 재사용하고 종료·오류·인터럽트 신호 수신 시 해제; 기본적으로 헤드리스 듀얼 엔진 `both`(`chrome` + 오프스크린 `webkit`) 사용, `--browser safari` 또는 `all` 명시적 지정 시에만 실제 Safari 창 띄움, `WEBC_SAFARI_DRIVER=mcp`로 시스템 MCP 드라이버 호출 및 `WEBC_SAFARI_DRIVER=tp`로 기술 프리뷰 단독 검증 지원, 실패 시 0이 아닌 상태로 반환
- 오프스크린 `webkit` 드라이버 소스 코드는 `native/webkit/`에 위치하며, 첫 실행 시 `zig cc`(` /usr/bin/clang`로 폴백)로 자동 컴파일하고 `.cache/webkit-runner`에 캐시
- Safari 자동화가 인가되지 않은 경우, 도구는 비대화형 인가만 시도하며, 권한이 부족하거나 비밀번호 입력을 요구하면 즉시 오류를 반환

## 셰이더 제약 사항

- 영문 식별자, 10진 부동소수점 상수 및 라인 주석만 사용; 블록 주석은 압축 실패를 유발
- 진입점 이름(`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), 속성 이름 및 벡터 구성 요소 유지
- 압축 규칙 수정 후, `webc-3d check`와 `webc-3d shot --diff`로 컴파일 및 화면 동등성 검증
