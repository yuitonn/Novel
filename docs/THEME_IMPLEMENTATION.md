# テーマ実装ガイド

## 概要

Novel Appは**ライトモード**と**ダークモード（Deep Purple）**の2つのテーマをサポートしています。Tailwind CSS
v4のCSS変数ベースのテーマシステムを採用しています。

## アーキテクチャ

```
ThemeContext.tsx          # テーマ状態管理（React Context）
        ↓
document.documentElement  # <html>にclass="dark"を付与
        ↓
globals.css               # CSS変数が切り替わる
        ↓
Tailwind @theme inline    # CSS変数をTailwindユーティリティに登録
        ↓
コンポーネント             # dark:* クラスまたはCSS変数で適用
```

## ファイル構成

| ファイル                        | 役割                               |
| ------------------------------- | ---------------------------------- |
| `src/contexts/ThemeContext.tsx` | テーマ状態管理、localStorage永続化 |
| `src/styles/globals.css`        | CSS変数定義、Tailwindテーマ登録    |
| `tailwind.config.js`            | `darkMode: "class"` 設定           |

## テーマの切り替え方法

### コンポーネントから使用

```tsx
import { useThemeContext } from "@/contexts/ThemeContext";

function MyComponent() {
  const { theme, toggleTheme, isDark } = useThemeContext();

  return (
    <button onClick={toggleTheme}>
      {isDark ? "ライトモードへ" : "ダークモードへ"}
    </button>
  );
}
```

### 仕組み

1. `toggleTheme()` が呼ばれる
2. `ThemeContext` が状態を更新
3. `useEffect` で `<html>` に `class="dark"` を付与/削除
4. CSS変数が `:root.dark` の値に切り替わる
5. Tailwindの `dark:*` クラスが有効になる

## CSS変数一覧

### コアカラー

| 変数名         | ライト    | ダーク    | 用途                    |
| -------------- | --------- | --------- | ----------------------- |
| `--background` | `#ffffff` | `#1a1525` | ページ背景              |
| `--foreground` | `#1a1a1a` | `#e8e4f0` | テキスト                |
| `--card`       | `#ffffff` | `#252035` | カード背景              |
| `--popover`    | `#ffffff` | `#201a30` | ポップオーバー/モーダル |

### ブランドカラー

| 変数名        | ライト    | ダーク    | 用途             |
| ------------- | --------- | --------- | ---------------- |
| `--primary`   | `#030213` | `#9b6dff` | プライマリボタン |
| `--secondary` | `#f4f4f6` | `#302848` | セカンダリ要素   |

### UIカラー

| 変数名               | ライト            | ダーク    | 用途              |
| -------------------- | ----------------- | --------- | ----------------- |
| `--muted`            | `#ececf0`         | `#28203a` | 控えめな背景      |
| `--muted-foreground` | `#717182`         | `#a8a0c0` | 控えめなテキスト  |
| `--accent`           | `#e9ebef`         | `#3a3055` | アクセント/ホバー |
| `--border`           | `rgba(0,0,0,0.1)` | `#3d3358` | ボーダー          |

### サイドバー

| 変数名                 | ライト    | ダーク    |
| ---------------------- | --------- | --------- |
| `--sidebar`            | `#fafafa` | `#1e1830` |
| `--sidebar-foreground` | `#1a1a1a` | `#e8e4f0` |
| `--sidebar-border`     | `#e8e8e8` | `#3d3358` |

## テーマ編集方法

### 1. CSS変数を変更する

`src/styles/globals.css` の `:root` (ライト) または `:root.dark` (ダーク) セクションを編集:

```css
/* ダークモードの背景色を変更する例 */
:root.dark {
  --background: #1a1525; /* ← この値を変更 */
}
```

### 2. 新しい色を追加する

1. CSS変数を定義:

```css
:root {
  --my-custom-color: #ff0000;
}
:root.dark {
  --my-custom-color: #00ff00;
}
```

2. `@theme inline` に登録:

```css
@theme inline {
  --color-my-custom: var(--my-custom-color);
}
```

3. コンポーネントで使用:

```tsx
<div className="bg-my-custom">...</div>
```

### 3. ダークモード専用スタイル

Tailwindの `dark:` プレフィックスを使用:

```tsx
<div className="bg-white dark:bg-dark-sidebar">
  <p className="text-gray-900 dark:text-dark-text">テキスト</p>
</div>
```

## ユーティリティクラス

### dark-\* ユーティリティ

`@theme inline` で登録済みのダークモード用ユーティリティ:

| クラス                     | 用途           |
| -------------------------- | -------------- |
| `dark:bg-dark-bg`          | ダーク背景     |
| `dark:bg-dark-sidebar`     | サイドバー背景 |
| `dark:border-dark-border`  | ボーダー       |
| `dark:text-dark-text`      | テキスト       |
| `dark:hover:bg-dark-hover` | ホバー時背景   |

## モーダルのスタイリング

### ModalContainer

```tsx
// src/components/Modal.tsx
<div className={`
  bg-white/95 dark:bg-dark-sidebar/95
  border-white/60 dark:border-dark-border
  ...
`}>
```

### フォーム入力

```tsx
<input className="
  bg-white dark:bg-dark-bg
  text-gray-900 dark:text-dark-text
  border-gray-200 dark:border-dark-border
" />
```

### ボタン

```tsx
// プライマリボタン
<button className="bg-blue-500 text-white">送信</button>

// セカンダリボタン
<button className="
  bg-gray-100 dark:bg-dark-hover
  text-gray-700 dark:text-dark-text
">キャンセル</button>
```

## トラブルシューティング

### 色が適用されない

1. `@theme inline` に色が登録されているか確認
2. CSS変数名のタイポがないか確認
3. `dark:` プレフィックスが正しく使われているか確認

### ダークモードが切り替わらない

1. `<html>` に `class="dark"` が付与されているか確認（DevTools）
2. `tailwind.config.js` で `darkMode: "class"` が設定されているか確認

### 特定のコンポーネントだけ色がおかしい

1. ハードコードされた色（`bg-white`, `text-gray-900`）に `dark:` 対応を追加
2. CSS変数ベースの色（`bg-background`, `text-foreground`）を使用

## 今後の展望

- [ ] テーマカスタマイズUI（ユーザーが色を選択）
- [ ] 追加テーマ（セピア、ハイコントラストなど）
- [ ] システム設定に連動するオプション
- [ ] アニメーション付きテーマ切り替え
