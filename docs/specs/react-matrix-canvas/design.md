# Design Document: react-matrix-canvas

## Overview

`react-matrix-canvas`
は、マトリクス（グリッド）ベースのインタラクティブキャンバスを提供するReactコンポーネントライブラリ。アイゼンハワーマトリクス、BCGマトリクス、リスクマトリクスなどのビジネスツールを簡単に構築できる。

### 設計原則

1. **Headless優先**: スタイルは最小限、カスタマイズ性を重視
2. **Composable**: 小さなコンポーネントを組み合わせて使用
3. **Type-safe**: 完全なTypeScript型定義
4. **Zero-dependency**: React以外の依存なし

## Architecture

```
react-matrix-canvas/
├── src/
│   ├── components/
│   │   ├── MatrixCanvas.tsx      # メインコンテナ
│   │   ├── Zone.tsx              # ゾーンコンポーネント
│   │   ├── Marker.tsx            # マーカーコンポーネント
│   │   └── Tooltip.tsx           # ツールチップコンポーネント
│   ├── hooks/
│   │   ├── useDraggable.ts       # ドラッグロジック
│   │   ├── useTooltip.ts         # ツールチップロジック
│   │   └── useZoneDetection.ts   # ゾーン判定ロジック
│   ├── context/
│   │   └── MatrixContext.tsx     # キャンバス状態共有
│   ├── types.ts                  # 型定義
│   ├── utils.ts                  # ユーティリティ関数
│   └── index.ts                  # エクスポート
├── package.json
├── tsconfig.json
├── vite.config.ts                # ライブラリビルド設定
└── README.md
```

## Components and Interfaces

### MatrixCanvas（メインコンポーネント）

```tsx
interface MatrixCanvasProps {
  /** ゾーン設定（省略時はゾーンなしのフリーキャンバス） */
  zones?: ZoneConfig[];
  /** グリッド設定（省略時はゾーン数から自動計算、ゾーンなしの場合は無視） */
  grid?: { rows: number; cols: number };
  /** キャンバスクリック時のコールバック */
  onCanvasClick?: (position: Position, zoneId: string | null) => void;
  /** カスタムクラス名 */
  className?: string;
  /** カスタムスタイル */
  style?: React.CSSProperties;
  /** 子要素（Marker） */
  children?: React.ReactNode;
}

// ゾーン設定のバリエーション例
// 1. ゾーンなし（フリーキャンバス）
<MatrixCanvas>
  <Marker id="1" position={{ x: 30, y: 40 }} />
</MatrixCanvas>

// 2. 2ゾーン（左右分割）
<MatrixCanvas
  zones={[
    { id: 'low', label: 'Low', position: { row: 0, col: 0 } },
    { id: 'high', label: 'High', position: { row: 0, col: 1 } },
  ]}
  grid={{ rows: 1, cols: 2 }}
/>

// 3. 4ゾーン（2x2）
<MatrixCanvas zones={zones} grid={{ rows: 2, cols: 2 }} />

// 4. 9ゾーン（3x3）
<MatrixCanvas zones={zones} grid={{ rows: 3, cols: 3 }} />

interface ZoneConfig {
  /** ゾーンID */
  id: string;
  /** 表示ラベル */
  label?: string;
  /** 背景色 */
  backgroundColor?: string;
  /** ラベルの色 */
  labelColor?: string;
  /** グリッド位置（row, col）- 0始まり */
  position: { row: number; col: number };
}

// ゾーンなしの場合
// - zones を省略または空配列
// - onCanvasClick の zoneId は null
// - Marker の zoneId は省略可能
```

### Marker（マーカーコンポーネント）

```tsx
interface MarkerProps<T = unknown> {
  /** マーカーID */
  id: string;
  /** 位置（0-100%） */
  position?: Position;
  /** 所属ゾーンID（ゾーンなしの場合は省略可） */
  zoneId?: string;
  /** マーカーに紐づくデータ */
  data?: T;
  /** 位置変更時のコールバック */
  onPositionChange?: (position: Position) => void;
  /** ゾーン変更時のコールバック */
  onZoneChange?: (newZoneId: string, oldZoneId: string) => void;
  /** ドラッグ終了時のコールバック */
  onDragEnd?: () => void;
  /** クリック時のコールバック */
  onClick?: () => void;
  /** ツールチップコンテンツ */
  tooltip?: React.ReactNode | ((data: T) => React.ReactNode);
  /** カスタムレンダリング */
  children?: React.ReactNode;
  /** ドラッグ無効化 */
  disabled?: boolean;
  /** サイズ（px） */
  size?: number;
  /** 色 */
  color?: string;
}

interface Position {
  x: number; // 0-100
  y: number; // 0-100
}
```

### Tooltip（ツールチップコンポーネント）

```tsx
interface TooltipProps {
  /** 表示するコンテンツ */
  content: React.ReactNode;
  /** 表示遅延（ms） */
  showDelay?: number;
  /** 非表示遅延（ms） */
  hideDelay?: number;
  /** 位置 */
  placement?: 'top' | 'bottom' | 'left' | 'right';
}
```

## Data Models

### Position

```tsx
interface Position {
  /** X座標（0-100%） */
  x: number;
  /** Y座標（0-100%） */
  y: number;
}
```

### ZoneConfig

```tsx
interface ZoneConfig {
  id: string;
  label?: string;
  backgroundColor?: string;
  labelColor?: string;
  position: { row: number; col: number };
}
```

### MatrixContext

```tsx
interface MatrixContextValue {
  /** キャンバスのref */
  canvasRef: React.RefObject<HTMLDivElement>;
  /** グリッド設定 */
  grid: { rows: number; cols: number };
  /** ゾーン設定 */
  zones: ZoneConfig[];
  /** 座標からゾーンIDを取得 */
  getZoneFromPosition: (position: Position) => string;
  /** ゾーンのデフォルト位置を取得 */
  getDefaultPosition: (zoneId: string, index?: number) => Position;
}
```

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a
formal statement about what the system should do. Properties serve as the bridge between human-readable specifications
and machine-verifiable correctness guarantees._

### Property 1: Zone rendering consistency

_For any_ valid zone configuration array, the rendered MatrixCanvas SHALL contain exactly the same number of zone
elements as the configuration array length, and each zone SHALL display its configured label and background color.

**Validates: Requirements 1.1, 1.2, 1.3**

### Property 2: Marker position accuracy

_For any_ marker with position {x, y} where 0 ≤ x ≤ 100 and 0 ≤ y ≤ 100, the rendered marker's style SHALL reflect those
percentage coordinates.

**Validates: Requirements 2.1, 2.4**

### Property 3: Default position within zone bounds

_For any_ marker without an explicit position, the calculated default position SHALL fall within the boundaries of its
assigned zone.

**Validates: Requirements 2.3**

### Property 4: Drag position clamping

_For any_ drag operation, the resulting position coordinates SHALL be clamped to the range [0, 100] for both x and y.

**Validates: Requirements 3.4**

### Property 5: Zone detection accuracy

_For any_ position {x, y} within the canvas, the getZoneFromPosition function SHALL return the correct zone ID based on
the grid configuration.

**Validates: Requirements 3.3, 5.1**

### Property 6: Keyboard movement direction

_For any_ arrow key press on a focused marker, the marker SHALL move in the corresponding direction (ArrowUp → y
decreases, ArrowDown → y increases, ArrowLeft → x decreases, ArrowRight → x increases).

**Validates: Requirements 6.2**

## Error Handling

| エラー状況          | 対応                                          |
| ------------------- | --------------------------------------------- |
| 無効なゾーン設定    | コンソール警告 + デフォルト値使用             |
| 範囲外の座標        | 0-100にクランプ                               |
| 存在しないゾーンID  | コンソール警告 + 最初のゾーンにフォールバック |
| Contextなしでの使用 | エラーメッセージ付きでthrow                   |

## Testing Strategy

### Unit Tests

- コンポーネントのレンダリング確認
- イベントハンドラの呼び出し確認
- エッジケース（空配列、境界値など）

### Property-Based Tests

- **fast-check** を使用
- 各Correctness Propertyに対応するテストを実装
- 最低100イテレーション

### テストファイル構成

```
src/
├── __tests__/
│   ├── MatrixCanvas.test.tsx
│   ├── Marker.test.tsx
│   ├── useZoneDetection.test.ts
│   └── properties.test.ts      # Property-based tests
```
