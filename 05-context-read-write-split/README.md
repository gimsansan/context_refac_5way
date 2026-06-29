# 05 — Context 분리 (읽기 / 변경)

> 개념·구조·구현·설계 의도 상세: [`ARTIFACT.md`](./ARTIFACT.md)

## 실행

```bash
npm install
npm run dev
```

→ http://localhost:5177

## 테스트 방법

1. **BEFORE — Context 1개** / **AFTER — Value / Actions 분리** 토글을 선택합니다.
2. **theme 토글 (light ↔ dark)** 버튼을 여러 번 누릅니다.
3. **ThemePreview(theme 읽기)** 와 **ResetButton(setTheme만 사용)** 패널의 "렌더" 배지를 관찰합니다.

| 모드 | theme 토글 시 ThemePreview | theme 토글 시 ResetButton |
|------|------|------|
| BEFORE (1개) | 증가 | 같이 **증가** ❌ |
| AFTER (분리) | 증가 | **그대로** ✅ |

## 이 동작으로 말하려는 것 (의도)

- BEFORE: `{ theme, setTheme }`를 한 Context에 담으면, theme이 바뀔 때 value 객체가 새로 만들어집니다. 그래서 **setTheme만 쓰는** `ResetButton`도 theme 변경 때문에 리렌더됩니다.
- AFTER: 읽기 값(`theme`)은 `ThemeValueContext`, 변경 함수(`setTheme`)는 `ThemeActionsContext`로 **분리**합니다.
  - `setTheme`의 참조는 절대 안 바뀌므로 `ThemeActionsContext`는 항상 그대로 → `ResetButton`은 깨어나지 않습니다.
  - theme이 바뀌면 `ThemeValueContext`만 바뀌므로 `ThemePreview`만 리렌더됩니다.

### 왜 소비자를 `React.memo` + Before/After 변형으로 나눴나

- `ResetButton`이 memo가 아니면, theme state를 가진 부모가 리렌더될 때 **무조건 같이 리렌더**되어 읽기/변경 분리 효과가 가려집니다. `memo`로 감싸면 props가 없고(빈 props) 구독한 actions Context도 안 바뀌므로 **skip**됩니다.
- `split ? useThemeActions() : useTheme().setTheme` 같은 **조건부 훅은 규칙 위반**이라, `ResetButtonBefore`(useTheme 구독) / `ResetButtonAfter`(useThemeActions 구독)로 분리했습니다.

## 핵심 코드

- `src/context/ThemeContext.jsx` — `ThemeContext`(통합) + `ThemeValueContext` / `ThemeActionsContext`(분리)
- `src/providers/ThemeProviders.jsx` — split에 따라 통합/분리 Provider 렌더
- `src/components/ThemePreview.jsx`(읽기), `ResetButton.jsx`(변경) — `~Before`/`~After`(둘 다 `memo`)

## 주의

- 개발 모드 `StrictMode` 때문에 리렌더되는 컴포넌트는 카운트가 2씩 올라갑니다.
- 이 패턴은 **드물게** 필요합니다. setter-only 소비자가 무거운 컴포넌트 안에 있을 때 의미가 있고, 대부분의 앱에서는 과한 최적화입니다.
