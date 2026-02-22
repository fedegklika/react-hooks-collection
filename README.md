# ⚛️ React Hooks Collection

[![CI](https://img.shields.io/badge/CI-passing-brightgreen)](#)

> Battle-tested, typed and SSR-safe React hooks with **zero dependencies**, fully typed in TypeScript.

[![npm](https://img.shields.io/badge/npm-ready-CB3837?logo=npm)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](#)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## ✨ Hooks

| Hook | Description |
|------|-------------|
| `useDebounce` | Debounce any fast-changing value |
| `useLocalStorage` | State that syncs with localStorage |
| `useMediaQuery` | Respond to CSS media queries |
| `useOnClickOutside` | Run callback when user clicks outside a ref |
| `useIntersection` | Observe element visibility |
| `usePrevious` | Keep the previous value of state/props |
| `useToggle` | Boolean state with toggle helper |
| `useCopyToClipboard` | Copy text with feedback |
| `useInterval` | Declarative setInterval |
| `useTimeout` | Declarative setTimeout |

## 🚀 Install

```bash
npm install @fedegklika/react-hooks
# or
pnpm add @fedegklika/react-hooks
```

## 📖 Usage

> 🔥 Tree-shakeable ESM build, fully typed, zero runtime deps.


```tsx
import { useDebounce, useLocalStorage } from '@fedegklika/react-hooks';

function SearchBox() {
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 300);
  // ...
}
```

## 🧪 Testing

All hooks have unit tests. Coverage target: 90%+.



All hooks tested with Vitest + React Testing Library. Run:

```bash
npm test
```

## 📄 License

MIT © Federico Klikaylo

## 🙌 Contributions

PRs welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).
