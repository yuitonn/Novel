# Requirements Document

## Introduction

`react-matrix-canvas`
は、2x2や3x3などのマトリクス（グリッド）上にマーカーを配置し、ドラッグで移動できるReactコンポーネントライブラリ。アイゼンハワーマトリクス、BCGマトリクス、リスクマトリクスなどのビジネスツールを簡単に構築できる。

## Glossary

- **Matrix_Canvas**: マトリクス全体を表示するコンテナコンポーネント
- **Zone**: マトリクスを分割した各領域（例：2x2なら4つのゾーン）
- **Marker**: ゾーン上に配置されるドラッグ可能なアイテム
- **Tooltip**: マーカーホバー時に表示されるポップアップ
- **Position**: マーカーの座標（0-100%のパーセンテージ）

## Requirements

### Requirement 1: マトリクスキャンバスの表示

**User Story:** As a developer, I want to render a matrix canvas with configurable zones, so that I can create various
matrix-based UIs.

#### Acceptance Criteria

1. WHEN a Matrix_Canvas is rendered with zone configuration, THE Matrix_Canvas SHALL display zones in a grid layout
2. WHEN zones are configured with labels and colors, THE Matrix_Canvas SHALL render each zone with its specified label
   and background color
3. THE Matrix_Canvas SHALL support 2x2, 3x3, and custom grid configurations
4. WHEN the container is resized, THE Matrix_Canvas SHALL maintain aspect ratio and responsive layout

### Requirement 2: マーカーの配置と表示

**User Story:** As a developer, I want to place markers on the canvas at specific positions, so that I can visualize
items on the matrix.

#### Acceptance Criteria

1. WHEN markers are provided with position data, THE Matrix_Canvas SHALL render markers at the specified percentage
   coordinates
2. THE Marker SHALL support custom rendering via render prop or children
3. WHEN a marker has no explicit position, THE Matrix_Canvas SHALL calculate a default position within its zone
4. THE Marker SHALL display with configurable size and color

### Requirement 3: マーカーのドラッグ移動

**User Story:** As a user, I want to drag markers to new positions, so that I can reorganize items on the matrix.

#### Acceptance Criteria

1. WHEN a user drags a Marker, THE Marker SHALL follow the cursor position
2. WHEN a Marker is dragged to a new position, THE Matrix_Canvas SHALL call onPositionChange with the new coordinates
3. WHEN a Marker crosses into a different Zone, THE Matrix_Canvas SHALL call onZoneChange with the new zone ID
4. THE Marker SHALL remain within the canvas boundaries during drag operations
5. WHEN drag ends, THE Matrix_Canvas SHALL call onDragEnd callback

### Requirement 4: ツールチップの表示

**User Story:** As a user, I want to see a tooltip when hovering over a marker, so that I can view additional
information.

#### Acceptance Criteria

1. WHEN a user hovers over a Marker, THE Tooltip SHALL appear after a configurable delay
2. WHEN a user moves the cursor away from the Marker, THE Tooltip SHALL hide after a configurable delay
3. THE Tooltip SHALL support custom content via render prop
4. THE Tooltip SHALL position itself to avoid overflow outside the viewport
5. WHEN a user hovers over the Tooltip itself, THE Tooltip SHALL remain visible

### Requirement 5: キャンバスクリックイベント

**User Story:** As a developer, I want to handle clicks on empty canvas areas, so that I can add new markers at clicked
positions.

#### Acceptance Criteria

1. WHEN a user clicks on an empty area of the canvas, THE Matrix_Canvas SHALL call onCanvasClick with position and zone
   information
2. WHEN a user clicks on a Marker, THE Matrix_Canvas SHALL NOT trigger onCanvasClick
3. THE onCanvasClick callback SHALL receive coordinates in percentage format (0-100)

### Requirement 6: アクセシビリティ

**User Story:** As a user with accessibility needs, I want the matrix canvas to be keyboard accessible, so that I can
use it without a mouse.

#### Acceptance Criteria

1. THE Marker SHALL be focusable via keyboard navigation
2. WHEN a Marker is focused and arrow keys are pressed, THE Marker SHALL move in the corresponding direction
3. THE Matrix_Canvas SHALL provide appropriate ARIA labels for screen readers

### Requirement 7: TypeScript型定義

**User Story:** As a TypeScript developer, I want comprehensive type definitions, so that I can use the library with
full type safety.

#### Acceptance Criteria

1. THE library SHALL export all component prop types
2. THE library SHALL export zone configuration types
3. THE library SHALL export callback function types
4. THE library SHALL support generic types for marker data

### Requirement 8: ゼロ依存・軽量

**User Story:** As a developer, I want a lightweight library with minimal dependencies, so that I can keep my bundle
size small.

#### Acceptance Criteria

1. THE library SHALL have zero runtime dependencies (peer dependency on React only)
2. THE library SHALL be tree-shakeable
3. THE library SHALL provide ESM and CJS builds
