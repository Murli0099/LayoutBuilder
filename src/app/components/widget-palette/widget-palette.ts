import { CdkDragMove, DragDropModule } from '@angular/cdk/drag-drop';
import { Component, EventEmitter, Output } from '@angular/core';
import { CanvasWidgetModel } from '../../models/canvas-widget.model';
import { PalettePreviewModel } from '../../models/palette-preview.model';

@Component({
  selector: 'app-widget-palette',
  standalone: true,
  imports: [DragDropModule],
  templateUrl: './widget-palette.html',
  styleUrls: ['./widget-palette.css'],
})
export class WidgetPalette {
  @Output() previewChange = new EventEmitter<PalettePreviewModel>();

  readonly widgetOptions: ReadonlyArray<{ label: string; type: CanvasWidgetModel['type'] }> = [
    { label: 'Input Field', type: 'input' },
    { label: 'Button', type: 'button' },
    { label: 'Dropdown', type: 'dropdown' },
  ];
  onPaletteDragStart(type: CanvasWidgetModel['type']) {
    this.previewChange.emit({ active: false, type, x: 0, y: 0 });
  }

  onPaletteDragMove(type: CanvasWidgetModel['type'], event: CdkDragMove<unknown>) {
    const canvasSurface = document.getElementById('canvasList');
    if (!canvasSurface) {
      this.previewChange.emit({ active: false, type, x: 0, y: 0 });
      return;
    }

    const rect = canvasSurface.getBoundingClientRect();
    const widgetSizeByType: Record<CanvasWidgetModel['type'], { w: number; h: number }> = {
      input: { w: 220, h: 44 },
      button: { w: 130, h: 42 },
      dropdown: { w: 220, h: 44 },
    };
    const size = widgetSizeByType[type];

    const x = Math.max(
      0,
      Math.min(Math.round(event.pointerPosition.x - rect.left), Math.max(0, rect.width - size.w))
    );
    const y = Math.max(
      0,
      Math.min(Math.round(event.pointerPosition.y - rect.top), Math.max(0, rect.height - size.h))
    );
    const isInsideCanvas =
      event.pointerPosition.x >= rect.left &&
      event.pointerPosition.x <= rect.right &&
      event.pointerPosition.y >= rect.top &&
      event.pointerPosition.y <= rect.bottom;

    this.previewChange.emit({
      active: isInsideCanvas,
      type,
      x: isInsideCanvas ? x : 0,
      y: isInsideCanvas ? y : 0,
    });
  }

  onPaletteDragEnd() {
    this.previewChange.emit({ active: false, type: null, x: 0, y: 0 });
  }
}
