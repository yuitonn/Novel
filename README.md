# 📚 Novel

> "理想"になりたいを応援するタスク管理アプリ

学生・フリーランス向けの目標達成支援ツール。HBR（Harvard Business
Review）の理論をベースに、「未知への恐怖」を「既知の安心」に変えます。

## 🚀 クイックスタート

```bash
npm install
npm run dev
```

http://localhost:3000 でアプリが起動します。

## 🏗️ アーキテクチャ

```
Router → Layout → Feature（pages/レイヤーなし）
```

Feature-Sliced Designパターンを採用し、機能ごとにコードを整理しています。

## 📁 ディレクトリ構造

```
src/
├── 🧩 components/       # 共通UIコンポーネント
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── Modal.tsx
│   └── DeleteConfirmModal.tsx
│
├── 🎯 features/         # 機能モジュール
│   ├── app/             # アプリ本体の機能
│   │   ├── project/     # プロジェクト管理
│   │   ├── hobbit/      # タスク管理（4象限）
│   │   ├── design/      # 目標設計
│   │   ├── action/      # アクション実行
│   │   ├── novel/       # 振り返り
│   │   └── settings/    # 設定
│   │
│   ├── auth/            # 認証機能
│   │
│   └── marketing/       # マーケティング系
│       ├── landing/     # ランディングページ
│       ├── pricing/     # 料金プラン
│       ├── checkout/    # 決済
│       └── legal/       # 利用規約・プライバシー
│
├── 🔀 router/           # ルーティング
│   ├── routes/          # ルート定義
│   └── guards/          # 認証ガード
│
├── 📐 layouts/          # レイアウトコンポーネント
│   ├── AppLayout.tsx
│   ├── MarketingLayout.tsx
│   └── AuthLayout.tsx
│
├── 🪝 hooks/            # 共通カスタムフック
├── 🗄️ stores/           # Zustand状態管理
├── 📝 types/            # 型定義
└── 🎨 styles/           # グローバルスタイル
```

## 🎯 ドメイン知識

### 4象限マトリクス（Hobbit）

タスクを重要度と緊急度で4つの象限に分類：

| 象限            | 名前                    | 説明               |
| --------------- | ----------------------- | ------------------ |
| 🎨 Design       | 重要 × 緊急でない       | 目標設計・計画     |
| ⚡ Action       | 重要 × 緊急             | 今すぐやるべきこと |
| 🗑️ Hold/Delete  | 重要でない × 緊急でない | 保留・削除候補     |
| 🚀 Leave/Action | 重要でない × 緊急       | 委任・即実行       |

### 振り返りラベル（Novel）

タスク完了時に付与する6つのラベル：

| ラベル      | 意味               |
| ----------- | ------------------ |
| 🎯 達成     | 目標を達成した     |
| 💡 学んだ   | 新しい気づきを得た |
| 🔄 リトライ | 再挑戦が必要       |
| 📊 分析     | 深く分析した       |
| 🙏 感謝     | 感謝の気持ち       |
| 🏆 挑戦     | 新しい挑戦をした   |

### データモデル

```typescript
// プロジェクト
Project { id, name, do, createdAt, updatedAt }

// タスク（Hobbit）
Hobbit { id, projectId, title, description, quadrant, status, position, checkItems }

// 設計（Design）
Design { id, hobbitId, title, description, items }

// 振り返り（Novel）
Novel { id, hobbitId, designId, label, note, content }
```

## 🧩 Feature構造

各featureは以下の構造に従います：

```
feature/
├── FeatureName.tsx      # メインコンポーネント
├── index.ts             # バレルエクスポート
├── domain.ts            # 定数・設定（オプション）
├── components/          # 内部コンポーネント
│   ├── ComponentA.tsx
│   └── index.ts
└── hooks/               # カスタムフック
    └── useFeature.ts
```

## 🛠️ 技術スタック

| カテゴリ       | 技術                  |
| -------------- | --------------------- |
| フレームワーク | React 18 + Vite       |
| 言語           | TypeScript            |
| スタイリング   | Tailwind CSS          |
| 状態管理       | Zustand               |
| ルーティング   | React Router v7       |
| アイコン       | Lucide React          |
| フォーム       | Zod（バリデーション） |

## 🤝 コントリビュート

### 新機能の追加例

1. **featureディレクトリを作成**

```bash
mkdir -p src/features/app/new-feature/{components,hooks}
```

2. **メインコンポーネントを作成**

```tsx
// src/features/app/new-feature/NewFeature.tsx
import { useNewFeature } from './hooks/useNewFeature';
import { SomeComponent } from './components';

export function NewFeature() {
  const { data, handlers } = useNewFeature();

  return (
    <div>
      <SomeComponent data={data} {...handlers} />
    </div>
  );
}
```

3. **カスタムフックでロジックを分離**

```tsx
// src/features/app/new-feature/hooks/useNewFeature.ts
import { useState, useCallback } from 'react';

export function useNewFeature() {
  const [data, setData] = useState([]);

  const handleAction = useCallback(() => {
    // ロジック
  }, []);

  return { data, handlers: { handleAction } };
}
```

4. **バレルエクスポートを作成**

```tsx
// src/features/app/new-feature/index.ts
export { NewFeature } from './NewFeature';
```

5. **ルートに追加**

```tsx
// src/router/routes/app.tsx
import { NewFeature } from '@/features/app/new-feature';

// ルート定義に追加
{ path: 'new-feature', element: <NewFeature /> }
```

### コーディング規約

- 🎯 1ファイル150行以下を目安に分割
- 🪝 ロジックはカスタムフックに分離
- 📦 コンポーネントは`components/`に切り出し
- 🏷️ 型は明示的に定義（`type`推奨）
- 📝 JSXのセクションコメントは残す

## 📜 ライセンス

MIT License

---

**Built with ❤️ for dreamers**
