import { CanvasWidgetModel } from './canvas-widget.model';

export interface PalettePreviewModel {
  active: boolean;
  type: CanvasWidgetModel['type'] | null;
  x: number;
  y: number;
}
