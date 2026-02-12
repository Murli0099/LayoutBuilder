export interface CanvasWidgetModel {
  id: string;
  type: 'input' | 'button' | 'dropdown';
  x: number;
  y: number;
  w: number;
  h: number;
}
