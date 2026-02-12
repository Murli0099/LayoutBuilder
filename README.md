# Layout Builder (Angular Standalone)

Lightweight layout builder built with Angular standalone components and Angular CDK drag-drop.

## Tech

- Angular `21.1.0` (compatible with Angular 16+ requirement)
- TypeScript
- Angular CDK Drag & Drop

## Implemented Requirements

- Sidebar widget palette with draggable templates.
- Canvas drop zone where dropped widgets are created as persistent objects.
- Copy behavior from palette to canvas (palette templates stay reusable).
- Free-form drag for dropped widgets, constrained to canvas bounds.
- Widget resize handle for width/height updates.
- Layout state tracked as an array with:
  - `type`
  - `x`, `y`
  - `w`, `h`

## Architecture Decisions

- `App` owns the canonical `widgets: CanvasWidgetModel[]` state.
- `WidgetPalette` emits first-drag preview coordinates used by the canvas overlay.
- `DesignCanvas` handles create-on-drop and immutable widget updates.
- `CanvasWidget` handles in-canvas drag + resize interactions and emits updated widget state.
- Strong typing via `CanvasWidgetModel` for all widget layout data.

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
ng serve
```

3. Open:

```text
http://localhost:4200/
```

## Build

```bash
ng build
```
