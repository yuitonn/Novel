# Design Document: Hobbit Refactoring

## Overview

HobbitDotコンポーネントのリファクタリング設計。現在300行超のモノリシックなコンポーネントを、カスタムフックとサブコンポーネントに分割して可読性・保守性を向上させる。

## Architecture

```
src/features/app/hobbit/
├── components/
│   ├── HobbitDot.tsx          # 薄いコンポーネント（フック合成）
│   ├── HobbitTooltip.tsx      # ツールチップUI（新規）
│   ├── AreaGrid.tsx           # QuadrantGrid → リネーム
│   └── ...
├── hooks/
│   ├── useHobbits.ts          # 既存
│   ├── useDraggable.ts        # ドラッグ処理（新規）
│   ├── useTooltip.ts          # ツールチップ処理（新規）
│   └── useModalManager.ts     # モーダル状態管理（新規）
└── domain.ts                   # エリア関連ユーティリティ追加
```

## Components and Interfaces

### useDraggable Hook

```typescript
interface UseDraggableOptions {
  elementRef: RefObject<HTMLElement>;
  onPositionChange: (position: { x: number; y: number }, area: HobbitAreaType) => void;
  onDragEnd?: () => void;
  initialArea: HobbitAreaType;
}

interface UseDraggableReturn {
  isDragging: boolean;
  handleMouseDown: (e: React.MouseEvent) => void;
}

function useDraggable(options: UseDraggableOptions): UseDraggableReturn;
```

### useTooltip Hook

```typescript
interface UseTooltipOptions {
  elementRef: RefObject<HTMLElement>;
  hideDelay?: number; // default: 200ms
}

interface TooltipPosition {
  top: number;
  left: number;
}

interface UseTooltipReturn {
  showTooltip: boolean;
  tooltipPosition: TooltipPosition | null;
  handleShowTooltip: () => void;
  handleHideTooltip: () => void;
}

function useTooltip(options: UseTooltipOptions): UseTooltipReturn;
```

### useModalManager Hook

```typescript
type ModalType = 'novel' | 'deleteConfirm' | 'holdDelete' | 'leaveAction';

interface UseModalManagerReturn {
  openModals: Record<ModalType, boolean>;
  isAnyModalOpen: boolean;
  openModal: (type: ModalType) => void;
  closeModal: (type: ModalType) => void;
  closeAllModals: () => void;
}

function useModalManager(): UseModalManagerReturn;
```

### HobbitTooltip Component

```typescript
interface HobbitTooltipProps {
  hobbit: Hobbit;
  position: TooltipPosition;
  onSelect: () => void;
  onDelete: () => void;
  onComplete: () => void;
  onHoldDelete: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

function HobbitTooltip(props: HobbitTooltipProps): JSX.Element;
```

### Domain Functions

```typescript
// src/features/app/hobbit/domain.ts に追加

function getHobbitDotColor(area: HobbitAreaType, status: HobbitStatus): string;
function calculateAreaFromPosition(x: number, y: number): HobbitAreaType;
```

## Data Models

既存のデータモデルに変更なし。

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a
formal statement about what the system should do. Properties serve as the bridge between human-readable specifications
and machine-verifiable correctness guarantees._

### Property 1: Position to Area Mapping

_For any_ position (x, y) where 0 ≤ x ≤ 100 and 0 ≤ y ≤ 100, calculateAreaFromPosition SHALL return the correct area
based on quadrant boundaries (x < 50 / x >= 50, y < 50 / y >= 50).

**Validates: Requirements 1.2**

### Property 2: Modal Exclusivity

_For any_ sequence of modal open/close operations, when NovelModal is opened, LeaveActionModal SHALL be closed.

**Validates: Requirements 3.2**

### Property 3: isAnyModalOpen Consistency

_For any_ modal state, isAnyModalOpen SHALL be true if and only if at least one modal in openModals is true.

**Validates: Requirements 3.3**

### Property 4: Dot Color Determinism

_For any_ valid combination of area and status, getHobbitDotColor SHALL return a consistent color string.

**Validates: Requirements 4.2**

## Error Handling

- useDraggable: parentElementが存在しない場合は位置計算をスキップ
- useTooltip: elementRefが存在しない場合はnull位置を返す
- useModalManager: 不正なモーダルタイプは無視

## Testing Strategy

### Unit Tests

- 各フックの基本動作テスト
- HobbitTooltipのレンダリングテスト（各エリアタイプ）
- domain関数の境界値テスト

### Property-Based Tests

- fast-checkを使用
- 最低100イテレーション
- Property 1-4を実装

```typescript
// 例: Property 1のテスト
import fc from 'fast-check';

describe('calculateAreaFromPosition', () => {
  it('Property 1: Position to Area Mapping', () => {
    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 100 }),
        fc.float({ min: 0, max: 100 }),
        (x, y) => {
          const area = calculateAreaFromPosition(x, y);
          if (x < 50 && y < 50) expect(area).toBe('design');
          else if (x >= 50 && y < 50) expect(area).toBe('action');
          else if (x < 50 && y >= 50) expect(area).toBe('hold_delete');
          else expect(area).toBe('leave_action');
        }
      ),
      { numRuns: 100 }
    );
  });
});
```
