# react-matrix-canvas

A React component library for creating interactive matrix/grid canvases with draggable markers. Perfect for building
Eisenhower matrices, BCG matrices, risk matrices, and other quadrant-based UIs.

## Features

- 🎯 **Flexible Grid System** - Support for 2x2, 3x3, or custom grid configurations
- 🖱️ **Drag & Drop** - Smooth dragging with zone detection
- 💬 **Tooltips** - Built-in tooltip support with customizable content
- ⌨️ **Keyboard Navigation** - Full keyboard accessibility
- 🎨 **Customizable** - Minimal styling, easy to customize
- 📦 **Zero Dependencies** - Only React as peer dependency
- 🔷 **TypeScript** - Full type definitions included

## Installation

```bash
npm install react-matrix-canvas
```

## Quick Start

```tsx
import { MatrixCanvas, Marker } from 'react-matrix-canvas';

const zones = [
  { id: 'urgent-important', label: 'Do First', backgroundColor: '#fee2e2', position: { row: 0, col: 0 } },
  { id: 'not-urgent-important', label: 'Schedule', backgroundColor: '#dbeafe', position: { row: 0, col: 1 } },
  { id: 'urgent-not-important', label: 'Delegate', backgroundColor: '#fef3c7', position: { row: 1, col: 0 } },
  { id: 'not-urgent-not-important', label: 'Eliminate', backgroundColor: '#f3e8ff', position: { row: 1, col: 1 } },
];

function App() {
  const [items, setItems] = useState([
    { id: '1', title: 'Task 1', zoneId: 'urgent-important', position: { x: 25, y: 25 } },
  ]);

  return (
    <MatrixCanvas
      zones={zones}
      grid={{ rows: 2, cols: 2 }}
      onCanvasClick={(position, zoneId) => {
        // Add new item at clicked position
      }}
      style={{ height: '500px' }}
    >
      {items.map(item => (
        <Marker
          key={item.id}
          id={item.id}
          position={item.position}
          zoneId={item.zoneId}
          onPositionChange={(newPos) => {
            setItems(prev => prev.map(i =>
              i.id === item.id ? { ...i, position: newPos } : i
            ));
          }}
          onZoneChange={(newZone) => {
            setItems(prev => prev.map(i =>
              i.id === item.id ? { ...i, zoneId: newZone } : i
            ));
          }}
          tooltip={<div>{item.title}</div>}
        />
      ))}
    </MatrixCanvas>
  );
}
```

## API Reference

### MatrixCanvas

Main container component.

| Prop                | Type                             | Description                                             |
| ------------------- | -------------------------------- | ------------------------------------------------------- |
| `zones`             | `ZoneConfig[]`                   | Zone configurations (optional for free canvas)          |
| `grid`              | `{ rows: number; cols: number }` | Grid dimensions (auto-calculated from zones if omitted) |
| `onCanvasClick`     | `(position, zoneId) => void`     | Callback when clicking empty canvas area                |
| `dragEndClickDelay` | `number`                         | Delay (ms) to ignore clicks after drag ends             |
| `renderZone`        | `(zone) => ReactNode`            | Custom zone renderer                                    |
| `className`         | `string`                         | Custom class name                                       |
| `style`             | `CSSProperties`                  | Custom styles                                           |

### Marker

Draggable marker component.

| Prop               | Type                               | Description                         |
| ------------------ | ---------------------------------- | ----------------------------------- |
| `id`               | `string`                           | Unique identifier                   |
| `position`         | `{ x: number; y: number }`         | Position in percentage (0-100)      |
| `zoneId`           | `string`                           | Current zone ID                     |
| `onPositionChange` | `(position) => void`               | Callback when position changes      |
| `onZoneChange`     | `(newZone, oldZone) => void`       | Callback when zone changes          |
| `onDragEnd`        | `() => void`                       | Callback when drag ends             |
| `onClick`          | `() => void`                       | Callback when clicked               |
| `tooltip`          | `ReactNode \| (data) => ReactNode` | Tooltip content                     |
| `renderTooltip`    | `(props) => ReactNode`             | Custom tooltip renderer             |
| `size`             | `number`                           | Marker size in pixels (default: 20) |
| `color`            | `string`                           | Marker color (default: #3b82f6)     |
| `hoverScale`       | `number`                           | Scale on hover (e.g., 1.25)         |
| `hoverClassName`   | `string`                           | Class name applied on hover         |
| `hoverStyle`       | `CSSProperties`                    | Style applied on hover              |
| `disabled`         | `boolean`                          | Disable dragging                    |
| `className`        | `string`                           | Custom class name                   |
| `style`            | `CSSProperties`                    | Custom styles                       |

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

## Examples

### Custom Tooltip with renderTooltip

```tsx
<Marker
  id="1"
  position={{ x: 50, y: 50 }}
  data={{ title: 'Task 1', status: 'active' }}
  renderTooltip={({ data, position, onMouseEnter, onMouseLeave }) => (
    <MyCustomTooltip
      data={data}
      position={position}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    />
  )}
/>
```

### Hover Effects

```tsx
<Marker
  id="1"
  position={{ x: 50, y: 50 }}
  hoverScale={1.25}
  hoverClassName="shadow-lg"
  hoverStyle={{ boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}
/>
```

### Prevent Click After Drag

```tsx
<MatrixCanvas
  zones={zones}
  dragEndClickDelay={150}  // Ignore clicks for 150ms after drag ends
  onCanvasClick={(position, zoneId) => {
    // This won't fire immediately after dragging
  }}
>
  {/* markers */}
</MatrixCanvas>
```

### Free Canvas (No Zones)

```tsx
<MatrixCanvas>
  <Marker id="1" position={{ x: 50, y: 50 }} />
</MatrixCanvas>
```

### 2-Zone Layout (Left/Right)

```tsx
<MatrixCanvas
  zones={[
    { id: 'low', label: 'Low', position: { row: 0, col: 0 } },
    { id: 'high', label: 'High', position: { row: 0, col: 1 } },
  ]}
  grid={{ rows: 1, cols: 2 }}
>
  {/* markers */}
</MatrixCanvas>
```

### 3x3 Grid

```tsx
<MatrixCanvas
  zones={[
    { id: '0-0', position: { row: 0, col: 0 } },
    { id: '0-1', position: { row: 0, col: 1 } },
    { id: '0-2', position: { row: 0, col: 2 } },
    // ... 9 zones total
  ]}
  grid={{ rows: 3, cols: 3 }}
>
  {/* markers */}
</MatrixCanvas>
```

## License

MIT
