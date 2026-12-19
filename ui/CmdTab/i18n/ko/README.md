# 여러 소스 명령 전환 패널

`Tab`, `Select`, `Code`, `store`를 조합한 복합 명령 표시 패널로, 탭 제목에 드롭다운 옵션을 내장하고 명령 출력을 실시간으로 연동하며 로컬 기본 설정을 영구 저장할 수 있습니다.

## 연동 핵심 사항

각 탭에는 `renderCmd(value)`를 제공하여 현재 선택 항목에 해당하는 명령 문자열을 반환해야 합니다. 드롭다운 옵션이 없는 경우 빈 목록을 전달합니다. 탭과 드롭다운은 각각 독립된 저장 키를 사용합니다. 외부 파라미터가 변경된 후 `refresh()`를 호출하여 명령을 다시 계산하고, 언마운트 시에는 `unmount()`를 호출합니다.

## 사용 예시

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      '온라인',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      '로컬',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## 매개변수 및 반환값

- `dom`：마운트할 호스트 노드
- `tab_li`：탭 튜플 목록 `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, 여기서 `opt_li`는 `[[value, label, meta?], ...]` 튜플 목록
- `active_val`：기본적으로 활성화되는 탭의 키 값
- `store_key`：선택한 탭을 영구 저장할 키 이름(선택 사항)
- `[setLabels, refresh, unmount]` 반환：탭 제목을 동적으로 업데이트하고 명령 내용을 강제로 새로고치며 언마운트 시 정리하는 함수
