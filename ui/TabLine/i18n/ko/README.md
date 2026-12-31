# 짧은 밑줄 탭 바

`webc add TabLine`을 실행하세요. 동일한 영역에서 여러 보기 모드를 전환할 때 적합하며, 예를 들어 '최근 읽은 글'과 '내 즐겨찾기'처럼 사용할 수 있습니다. 현재 탭은 어두운 색 글씨와 짧은 밑줄로 표시됩니다. 자체 콘텐츠 패널이 있거나 선택 사항을 저장해야 할 경우 [Tab](https://webc.site/zh/ui/Tab)을 사용할 수 있습니다.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('읽기 기록', ['최근 읽은 글', '내 즐겨찾기'])
```

- `TabLine(dom, value_li, active_val, onChange)`는 탭을 순서대로 마운트하며, 값은 숫자 또는 문자열을 사용할 수 있습니다. 페이지에서 초기 콘텐츠를 직접 렌더링합니다.
- `init(title, label_li)`는 탭 바의 접근성 이름과 각 항목의 텍스트를 한 번에 설정합니다. 언어를 전환할 때 다시 호출해도 선택된 항목과 포커스는 유지됩니다.
- 클릭하거나 좌우 방향키로 탭을 전환할 수 있으며, `Home`과 `End` 키로 맨 처음 또는 맨 끝으로 이동할 수 있습니다. 선택된 값이 변경되면 `onChange(value, keyboard)`가 호출되며, 반환값은 필요하지 않습니다. `keyboard`는 방향키 또는 맨 처음/끝 키를 통해 전환되었음을 나타내며, 폼을 다시 생성한 후 포커스를 복원할 때 유용합니다.
- `setVal('saved')`로 수동적으로 전환할 수 있으며, `setVal('saved', false)`는 선택 상태만 동기화합니다. 페이지를 나갈 때 `unmount()`를 호출하세요.

[Auth](https://webc.site/zh/ui/Auth)는 이 컴포넌트와 [DropChoice](https://webc.site/zh/ui/DropChoice)를 결합합니다. 휴대폰 비밀번호와 문자 메시지 로그인은 동일한 탭을 공유하며, 드롭다운 메뉴에서 현재 로그인 방식을 표시합니다.
