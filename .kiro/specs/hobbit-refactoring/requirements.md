# Requirements Document

## Introduction

HobbitDotコンポーネントを中心としたHobbit機能のリファクタリング。現在、HobbitDotは約300行のコードで、ドラッグ処理、ツールチップ、複数のモーダル管理、エリア判定など多くの責務を持っている。可読性と保守性を向上させるため、関心の分離とカスタムフックへの切り出しを行う。

## Glossary

- **HobbitDot**: Hobbitをマトリクス上に表示するドット型コンポーネント
- **Tooltip**: ドットにホバーした際に表示される情報パネル
- **Modal_Manager**: 複数のモーダル（Novel、Delete、LeaveAction等）の開閉状態を管理する仕組み
- **Drag_Handler**: ドラッグ＆ドロップによるHobbitの位置・エリア変更を処理する仕組み
- **Area**: Hobbitが属する4象限（design, action, hold_delete, leave_action）

## Requirements

### Requirement 1: ドラッグ処理の分離

**User Story:** As a developer, I want drag handling logic separated into a custom hook, so that the HobbitDot component
is easier to understand and maintain.

#### Acceptance Criteria

1. WHEN a developer imports useDraggable hook, THE Hook SHALL provide isDragging state and drag event handlers
2. WHEN a user drags a HobbitDot, THE Drag_Handler SHALL calculate new position and area based on mouse coordinates
3. WHEN drag ends, THE Drag_Handler SHALL call the onDragEnd callback if provided
4. THE useDraggable hook SHALL accept a ref to the draggable element and parent container

### Requirement 2: ツールチップ処理の分離

**User Story:** As a developer, I want tooltip logic separated into a custom hook, so that tooltip behavior can be
reused and tested independently.

#### Acceptance Criteria

1. WHEN a developer imports useTooltip hook, THE Hook SHALL provide showTooltip state, position, and show/hide handlers
2. WHEN a user hovers over an element, THE Tooltip_Handler SHALL calculate tooltip position relative to the element
3. WHEN a user moves mouse away, THE Tooltip_Handler SHALL delay hiding by 200ms to allow tooltip interaction
4. THE useTooltip hook SHALL handle cleanup of timeout refs on unmount

### Requirement 3: モーダル状態管理の分離

**User Story:** As a developer, I want modal state management centralized, so that multiple modals don't conflict and
state is predictable.

#### Acceptance Criteria

1. WHEN a developer imports useModalManager hook, THE Hook SHALL provide open/close functions for each modal type
2. WHEN NovelModal opens, THE Modal_Manager SHALL ensure LeaveActionModal is closed first
3. WHEN any modal is open, THE Modal_Manager SHALL provide isAnyModalOpen state
4. THE Modal_Manager SHALL support modal types: novel, deleteConfirm, holdDelete, leaveAction

### Requirement 4: エリア判定ロジックの集約

**User Story:** As a developer, I want area determination logic in the domain layer, so that it's consistent across
components.

#### Acceptance Criteria

1. WHEN calculating area from position, THE Domain SHALL use getHobbitAreaFromPosition function
2. WHEN determining dot color, THE Domain SHALL provide getHobbitDotColor function based on area and status
3. THE Domain SHALL export all area-related utilities from a single location

### Requirement 5: HobbitDotコンポーネントの簡素化

**User Story:** As a developer, I want HobbitDot to be a thin component that composes hooks, so that it's easy to read
and modify.

#### Acceptance Criteria

1. WHEN HobbitDot renders, THE Component SHALL use useDraggable for drag behavior
2. WHEN HobbitDot renders, THE Component SHALL use useTooltip for tooltip behavior
3. WHEN HobbitDot renders, THE Component SHALL use useModalManager for modal state
4. THE HobbitDot component SHALL be under 150 lines after refactoring

### Requirement 6: ツールチップコンテンツの分離

**User Story:** As a developer, I want tooltip content separated into its own component, so that it can be styled and
modified independently.

#### Acceptance Criteria

1. WHEN tooltip is shown, THE HobbitTooltip component SHALL render the content
2. THE HobbitTooltip component SHALL receive hobbit data and action handlers as props
3. THE HobbitTooltip component SHALL handle area-specific button rendering internally

### Requirement 7: 命名規則の統一（Quadrant → Area）

**User Story:** As a developer, I want consistent naming using "Area" instead of "Quadrant", so that the codebase is
easier to understand.

#### Acceptance Criteria

1. WHEN renaming QuadrantGrid, THE Component SHALL be renamed to AreaGrid
2. WHEN renaming quadrant-related functions, THE Functions SHALL use "area" terminology
3. THE Refactoring SHALL update all imports and references to use new names
4. THE Refactoring SHALL maintain backward compatibility during transition if needed
