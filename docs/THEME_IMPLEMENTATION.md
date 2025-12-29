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

| ファイル                        | 役割                                   |
| ------------------------------- | -------------------------------------- |
| `src/contexts/ThemeContext.tsx` | テーマ状態管理、localStorage永続化     |
| `src/styles/globals.css`        | CSS変数定義、Tailwindテーマ登録        |
| `src/domain/theme.ts`           | ダークテーマ色定数、ユーティリティ関数 |
| `tailwind.config.js`            | `darkMode: "class"` 設定               |

## ダークテーマ色定数（Domain）

`src/domain/theme.ts` でダークモードの色を一元管理しています。

### DARK_THEME_COLORS

| 定数名       | 値        | Tailwindクラス            | 用途                 |
| ------------ | --------- | ------------------------- | -------------------- |
| `background` | `#1a1525` | `dark:bg-dark-main`       | メイン背景           |
| `card`       | `#252035` | `dark:bg-dark-card`       | カード・サイドバー   |
| `hover`      | `#3a3055` | `dark:bg-dark-hover`      | ホバー・アクセント   |
| `border`     | `#3d3358` | `dark:border-dark-border` | ボーダー             |
| `active`     | `#4a4068` | `dark:bg-dark-active`     | アクティブ・選択状態 |

### DARK_TEXT_COLORS

| 定数名      | 値        | Tailwindクラス                  | 用途             |
| ----------- | --------- | ------------------------------- | ---------------- |
| `primary`   | `#e8e4f0` | `dark:text-dark-text`           | 見出し・強調     |
| `secondary` | `#a8a0c0` | `dark:text-dark-text-secondary` | 本文テキスト     |
| `muted`     | `#8a8298` | -                               | 控えめなテキスト |

### 使用例

```tsx
// Tailwindカスタムカラーを使用（推奨）
<div className="bg-white dark:bg-dark-card">
  <p className="text-gray-900 dark:text-dark-text">テキスト</p>
</div>

// グラデーションの場合
<div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-dark-main dark:to-dark-card">
```

### DARK_CLASSES（プログラマティック使用）

```tsx
import { DARK_CLASSES } from "@/domain";

// 動的にクラスを適用する場合
<div className={`bg-white ${DARK_CLASSES.bg.card}`}>
```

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

## Tailwindカスタムカラー（dark-\*）

`globals.css` の `@theme inline` で登録済みのダークモード用カスタムカラー:

| クラス                          | 色        | 用途               |
| ------------------------------- | --------- | ------------------ |
| `dark:bg-dark-main`             | `#1a1525` | メイン背景         |
| `dark:bg-dark-card`             | `#252035` | カード・サイドバー |
| `dark:bg-dark-hover`            | `#3a3055` | ホバー状態         |
| `dark:bg-dark-active`           | `#4a4068` | アクティブ状態     |
| `dark:border-dark-border`       | `#3d3358` | ボーダー           |
| `dark:text-dark-text`           | `#e8e4f0` | プライマリテキスト |
| `dark:text-dark-text-secondary` | `#a8a0c0` | セカンダリテキスト |

### グラデーション用

| クラス                 | 用途                       |
| ---------------------- | -------------------------- |
| `dark:from-dark-main`  | グラデーション開始色       |
| `dark:via-dark-main`   | グラデーション中間色       |
| `dark:to-dark-main`    | グラデーション終了色       |
| `dark:from-dark-card`  | カード色でのグラデーション |
| `dark:to-dark-card`    | カード色でのグラデーション |
| `dark:from-dark-hover` | ホバー色でのグラデーション |
| `dark:to-dark-hover`   | ホバー色でのグラデーション |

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

### グラデーション背景で `dark:bg-*` が効かない

**問題**: `bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:bg-dark-main`
のように指定しても、ダークモードで背景色が変わらない。

**原因**: Tailwindのグラデーションは `from-*`, `via-*`, `to-*` で構成されており、`dark:bg-*` だけでは上書きできない。

**解決策**: グラデーションの各色を `dark:` で上書きする。

```tsx
// ❌ 動作しない
<div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:bg-dark-main">

// ✅ 正しい方法（Tailwindカスタムカラーを使用）
<div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-dark-main dark:via-dark-main dark:to-dark-main">
```

単色にしたい場合は、`from-*`, `via-*`, `to-*` すべてを同じ色に設定する。

### ハードコードされた色を避ける

**問題**: `dark:bg-[#252035]` のようなハードコードは保守性が低い。

**解決策**: Tailwindカスタムカラーを使用する。

```tsx
// ❌ 避けるべき
<div className="dark:bg-[#252035] dark:border-[#3d3358]">

// ✅ 推奨
<div className="dark:bg-dark-card dark:border-dark-border">
```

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
